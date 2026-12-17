'use strict';

const fs = require('node:fs');
const path = require('node:path');

const FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js add "<tên việc>" | list | done <số> | rename <số> "<tên mới>"';

function load() {
  if (!fs.existsSync(FILE)) return { nextId: 1, tasks: [] };
  const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  if (!data || !Array.isArray(data.tasks) || !Number.isSafeInteger(data.nextId)) {
    throw new Error('Dữ liệu todos.json không hợp lệ.');
  }
  return data;
}

function save(data) {
  fs.writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function parseId(value) {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) {
    throw new Error('Số việc phải là số nguyên dương.');
  }
  const id = Number(value);
  if (!Number.isSafeInteger(id)) throw new Error('Số việc không hợp lệ.');
  return id;
}

function findTask(data, value) {
  const id = parseId(value);
  const task = data.tasks.find(item => item.id === id);
  if (!task) throw new Error(`Không có việc #${id}.`);
  return task;
}

function add(args) {
  const title = args.join(' ').trim();
  if (!title) throw new Error('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  return `Đã thêm #${task.id}: ${task.title}`;
}

function list() {
  const data = load();
  if (data.tasks.length === 0) return 'Chưa có việc nào.';
  return [...data.tasks].sort((a, b) => a.id - b.id)
    .map(task => `#${task.id} [${task.done ? 'x' : ' '}] ${task.title}`).join('\n');
}

function done(args) {
  const data = load();
  const task = findTask(data, args[0]);
  task.done = true;
  save(data);
  return `Đã xong #${task.id}: ${task.title}`;
}

function rename(args) {
  if (args.length < 2) throw new Error(USAGE);
  const data = load();
  const task = findTask(data, args[0]);
  const title = args.slice(1).join(' ').trim();
  if (!title) throw new Error('Tên việc không được rỗng.');
  task.title = title;
  save(data);
  return `Đã đổi tên #${task.id}: ${task.title}`;
}

function main(args) {
  const [command, ...rest] = args;
  if (command === 'add') return add(rest);
  if (command === 'list' && rest.length === 0) return list();
  if (command === 'done' && rest.length === 1) return done(rest);
  if (command === 'rename') return rename(rest);
  throw new Error(USAGE);
}

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}


