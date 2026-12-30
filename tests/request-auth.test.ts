// Telegram webhook authentication, exercised through the real Worker fetch handler.
// Room classes need workerd, so their modules are replaced with inert exports; the
// router never constructs them. Every Telegram side effect is a local spy.
// Bridge socket identity is covered by bridge-ws-identity.test.ts.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Env } from '../src/types';

vi.mock('../src/game-room', () => ({ GameRoom: class {} }));
vi.mock('../src/regicide/room', () => ({ RegicideRoom: class {} }));
vi.mock('../src/taidi/room', () => ({ TaiDiRoom: class {} }));
vi.mock('../src/connect4/room', () => ({ Connect4Room: class {} }));
vi.mock('../src/omok/room', () => ({ OmokRoom: class {} }));
vi.mock('../src/wordagents/room', () => ({ WordAgentsRoom: class {} }));
vi.mock('../src/flip7/room', () => ({ Flip7Room: class {} }));
vi.mock('../src/mahjong/room', () => ({ MahjongRoom: class {} }));
vi.mock('../src/slowleak/room', () => ({ SlowLeakRoom: class {} }));
vi.mock('../src/sixnimmt/room', () => ({ SixNimmtRoom: class {} }));

const JWT_SECRET = 'request-auth-test-only';
const WEBHOOK_SECRET = 'local-webhook-test-only';
const ORIGIN = 'https://funcentral.test';

type Handler = { fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> };
let worker: Handler;
let outbound: ReturnType<typeof vi.fn>;

beforeEach(async () => {
  // A fresh module per test resets the once-per-instance bot command registration.
  vi.resetModules();
  worker = (await import('../src/index')).default as unknown as Handler;
  outbound = vi.fn(async () => Response.json({ ok: true, result: true }));
  vi.stubGlobal('fetch', outbound);
});
afterEach(() => { vi.unstubAllGlobals(); });

function harness(bindings: Partial<Env> = {}) {
  const getByName = vi.fn(() => ({ fetch: vi.fn(async () => new Response('room')) }));
  const db = { prepare: vi.fn(() => { throw new Error('D1 must not be touched'); }), batch: vi.fn() };
  const rooms = Object.fromEntries(
    ['GAME', 'REGICIDE', 'TAIDI', 'CONNECT4', 'OMOK', 'MAHJONG', 'SIXNIMMT', 'WORDAGENTS', 'FLIP7', 'SLOWLEAK'].map((game) => [`${game}_ROOM`, { getByName }]),
  );
  const env = {
    ...rooms, DB: db, JWT_SECRET, TELEGRAM_BOT_TOKEN: 'test-token', TELEGRAM_BOT_USERNAME: 'local_test_only', ...bindings,
  } as unknown as Env;
  const ctx = { waitUntil: vi.fn(), passThroughOnException: vi.fn() } as unknown as ExecutionContext;
  return { env, ctx, db, getByName };
}

describe('Telegram /api/telegram webhook authentication', () => {
  const update = (text: string) => JSON.stringify({
    message: { chat: { id: -100123, type: 'supergroup', title: 'Card Club' }, from: { id: 42, username: 'ana' }, text },
  });
  const post = (headers: Record<string, string> = {}, text = '/newbridge') =>
    new Request(`${ORIGIN}/api/telegram`, { method: 'POST', headers, body: update(text) });

  it.each([
    ['absent', 503, {}, {}],
    ['empty', 503, { TELEGRAM_WEBHOOK_SECRET: '' }, { 'X-Telegram-Bot-Api-Secret-Token': '' }],
    ['configured, header missing', 401, { TELEGRAM_WEBHOOK_SECRET: WEBHOOK_SECRET }, {}],
    ['configured, header mismatched', 401, { TELEGRAM_WEBHOOK_SECRET: WEBHOOK_SECRET }, { 'X-Telegram-Bot-Api-Secret-Token': 'wrong' }],
    ['configured, header differs in case', 401, { TELEGRAM_WEBHOOK_SECRET: WEBHOOK_SECRET }, { 'X-Telegram-Bot-Api-Secret-Token': WEBHOOK_SECRET.toUpperCase() }],
  ])('secret %s → %i before reading the update or any side effect', async (_label, status, bindings, headers) => {
    // Dev login must not create a bypass.
    const h = harness({ ALLOW_DEV_LOGIN: '1', ...bindings });
    const request = post(headers);
    const response = await worker.fetch(request, h.env, h.ctx);
    expect(response.status).toBe(status);
    expect(await response.text()).not.toContain(WEBHOOK_SECRET);
    expect(request.bodyUsed).toBe(false);
    expect(outbound).not.toHaveBeenCalled();
    expect(h.ctx.waitUntil).not.toHaveBeenCalled();
    expect(h.db.prepare).not.toHaveBeenCalled();
    expect(h.getByName).not.toHaveBeenCalled();
  });

  it('processes a legitimate command when the header matches', async () => {
    const h = harness({ TELEGRAM_WEBHOOK_SECRET: WEBHOOK_SECRET });
    const request = post({ 'X-Telegram-Bot-Api-Secret-Token': WEBHOOK_SECRET }, '/help');
    const response = await worker.fetch(request, h.env, h.ctx);
    expect(response.status).toBe(200);
    expect(request.bodyUsed).toBe(true);
    expect(h.ctx.waitUntil).toHaveBeenCalledTimes(1); // command menu registration
    await Promise.all((h.ctx.waitUntil as ReturnType<typeof vi.fn>).mock.calls.map(([p]) => p));
    const methods = outbound.mock.calls.map(([url]) => new URL(String(url)).pathname.split('/').pop());
    expect(methods).toEqual(expect.arrayContaining(['setMyCommands', 'sendMessage']));
    const sent = outbound.mock.calls.find(([url]) => String(url).endsWith('/sendMessage'))!;
    expect(JSON.parse((sent[1] as RequestInit).body as string)).toMatchObject({ chat_id: '-100123' });
  });
});
