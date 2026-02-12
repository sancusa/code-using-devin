const CHANNEL_NAME = 'stage-timer-sync';

let channel = null;

export function getBroadcastChannel() {
  if (!channel) {
    channel = new BroadcastChannel(CHANNEL_NAME);
  }
  return channel;
}

export function broadcastMessage(type, data) {
  try {
    const ch = getBroadcastChannel();
    ch.postMessage({ type, data, timestamp: Date.now() });
  } catch {
    // ignore broadcast errors
  }
}

export function onBroadcastMessage(callback) {
  const ch = getBroadcastChannel();
  ch.onmessage = (event) => {
    callback(event.data);
  };
  return () => {
    ch.onmessage = null;
  };
}
