let stack = [];
let queue = [];
let stackOps = 0;
let queueOps = 0;
const MAX_SIZE = 8;

function switchTab(tab, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('stackPanel').classList.toggle('hidden', tab !== 'stack');
  document.getElementById('queuePanel').classList.toggle('hidden', tab !== 'queue');
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function addLog(listId, msg, cls) {
  const list = document.getElementById(listId);
  const empties = list.querySelectorAll('.log-empty');
  empties.forEach(e => e.remove());
  const li = document.createElement('li');
  li.className = `log-item ${cls}`;
  li.innerHTML = `<span>${msg}</span><span class="log-time">${getTime()}</span>`;
  list.insertBefore(li, list.firstChild);
}

/* ====== STACK ====== */
function stackPush() {
  const val = document.getElementById('stackInput').value.trim();
  if (!val) { alert('Enter a value!'); return; }
  if (stack.length >= MAX_SIZE) {
    addLog('stackLog', `Stack Overflow! Cannot push "${val}" — max size ${MAX_SIZE} reached`, 'error');
    return;
  }
  stack.push(val);
  stackOps++;
  document.getElementById('stackInput').value = '';
  renderStack();
  updateStackStats();
  addLog('stackLog', `Pushed "${val}" onto the stack`, 'push');
}

function stackPop() {
  if (stack.length === 0) {
    addLog('stackLog', 'Stack Underflow! Cannot pop from empty stack', 'error');
    return;
  }
  const val = stack[stack.length - 1];
  const items = document.querySelectorAll('.stack-item');
  if (items.length > 0) {
    items[items.length - 1].classList.add('popping');
    setTimeout(() => {
      stack.pop();
      stackOps++;
      renderStack();
      updateStackStats();
    }, 280);
  }
  addLog('stackLog', `Popped "${val}" from the stack`, 'pop');
}

function stackClear() {
  stack = [];
  renderStack();
  updateStackStats();
  addLog('stackLog', 'Stack cleared', 'error');
}

function renderStack() {
  const visual = document.getElementById('stackVisual');
  if (stack.length === 0) {
    visual.innerHTML = '<div class="empty-state">Stack is empty</div>';
    return;
  }
  visual.innerHTML = stack.map((val, i) => `
    <div class="stack-item ${i === stack.length - 1 ? 'top' : ''}">
      ${val}
    </div>
  `).join('');
}

function updateStackStats() {
  document.getElementById('stackSize').textContent = stack.length;
  document.getElementById('stackTop').textContent = stack.length > 0 ? stack[stack.length - 1] : '—';
  document.getElementById('stackOps').textContent = stackOps;
}

/* ====== QUEUE ====== */
function queueEnqueue() {
  const val = document.getElementById('queueInput').value.trim();
  if (!val) { alert('Enter a value!'); return; }
  if (queue.length >= MAX_SIZE) {
    addLog('queueLog', `Queue Full! Cannot enqueue "${val}" — max size ${MAX_SIZE} reached`, 'error');
    return;
  }
  queue.push(val);
  queueOps++;
  document.getElementById('queueInput').value = '';
  renderQueue();
  updateQueueStats();
  addLog('queueLog', `Enqueued "${val}" to the rear`, 'enqueue');
}

function queueDequeue() {
  if (queue.length === 0) {
    addLog('queueLog', 'Queue Empty! Cannot dequeue from empty queue', 'error');
    return;
  }
  const val = queue[0];
  const items = document.querySelectorAll('.queue-item');
  if (items.length > 0) {
    items[0].classList.add('dequeuing');
    setTimeout(() => {
      queue.shift();
      queueOps++;
      renderQueue();
      updateQueueStats();
    }, 280);
  }
  addLog('queueLog', `Dequeued "${val}" from the front`, 'dequeue');
}

function queueClear() {
  queue = [];
  renderQueue();
  updateQueueStats();
  addLog('queueLog', 'Queue cleared', 'error');
}

function renderQueue() {
  const visual = document.getElementById('queueVisual');
  if (queue.length === 0) {
    visual.innerHTML = '<div class="empty-state">Queue is empty</div>';
    return;
  }
  visual.innerHTML = queue.map((val, i) => `
    <div class="queue-item ${i === 0 ? 'front' : ''}">
      ${val}
    </div>
  `).join('');
}

function updateQueueStats() {
  document.getElementById('queueSize').textContent = queue.length;
  document.getElementById('queueFront').textContent = queue.length > 0 ? queue[0] : '—';
  document.getElementById('queueOps').textContent = queueOps;
}

document.getElementById('stackInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') stackPush();
});

document.getElementById('queueInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') queueEnqueue();
});