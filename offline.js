const status = document.getElementById('offline-status');
const setStatus = text => { if (status) status.textContent = text; };

if (!('serviceWorker' in navigator)) {
  setStatus('Offline mode is unavailable at this address. Open the app over HTTPS.');
} else {
  function check() {
    const worker = navigator.serviceWorker.controller;
    if (!status || !worker) return;
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      channel.port1.close();
      setStatus('Offline mode is not ready yet. Reopen this page while online.');
    }, 3500);
    channel.port1.onmessage = ({ data }) => {
      clearTimeout(timer);
      channel.port1.close();
      if (worker === navigator.serviceWorker.controller) setStatus(data.ready
        ? 'Ready for offline use'
        : 'Some offline files are missing. Reopen the app while online.');
    };
    worker.postMessage({ type: 'rahnegar-offline' }, [channel.port2]);
  }
  navigator.serviceWorker.addEventListener('controllerchange', check);
  navigator.serviceWorker.register('./sw.js').then(registration => {
    const watch = worker => worker?.addEventListener('statechange', () => {
      if (worker.state === 'redundant' && !navigator.serviceWorker.controller)
        setStatus('Offline setup failed. Reopen the app while online.');
    });
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
    check();
  }, () => setStatus('Offline setup failed. Reopen the app while online.'));
}
