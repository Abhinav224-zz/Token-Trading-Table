type PriceEvent = {
  id: string;
  price: number;
  changePct: number;
  volume24h: number;
};

export type FeedMessage = {
  type: "price";
  payload: PriceEvent[];
};

export class MockPriceFeed {
  private timer?: number;
  private listeners = new Set<(msg: FeedMessage) => void>();

  start(seed: PriceEvent[]) {
    let state = seed;
    this.stop();
    // @ts-ignore - window setInterval type mismatch across env
    this.timer = setInterval(() => {
      state = state.map((t) => {
        const drift = (Math.random() - 0.5) * Math.max(0.01, t.price * 0.004);
        const price = Math.max(0.0000001, t.price + drift);
        const changePct = (Math.random() - 0.5) * 2; // -1%..+1%
        const volumeDrift = Math.max(0, t.volume24h + (Math.random() - 0.4) * t.volume24h * 0.01);
        return { ...t, price, changePct, volume24h: volumeDrift };
      });
      const msg: FeedMessage = { type: "price", payload: state };
      this.listeners.forEach((cb) => cb(msg));
    }, 1200);
  }

  subscribe(cb: (msg: FeedMessage) => void) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  stop() {
    if (this.timer) {
      // @ts-ignore
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }
}

export const mockPriceFeed = new MockPriceFeed();
