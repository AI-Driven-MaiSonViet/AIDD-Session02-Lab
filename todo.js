'use strict';

const fs = require('node:fs');
const path = require('node:path');

const FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';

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

function isRealDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return false;
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day >= 1 && day <= days[month - 1];
}

function add(args) {
  const words = [...args];
  let due = null;
  const at = words.indexOf('--due');
  if (at !== -1) {
    if (words.indexOf('--due', at + 1) !== -1 || at !== words.length - 2) {
      throw new Error('Cách dùng: add "<tên việc>" [--due YYYY-MM-DD]');
    }
    due = words[at + 1];
    if (!isRealDate(due)) throw new Error(`Ngày hạn không hợp lệ: "${due}".`);
    words.splice(at, 2);
  }
  const title = words.join(' ').trim();
  if (!title) throw new Error('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  return `Đã thêm #${task.id}: ${task.title}`;
}

function list() {
  const data = load();
  if (data.tasks.length === 0) return 'Chưa có việc nào.';
  return [...data.tasks].sort((a, b) => a.id - b.id)
    .map(task => `#${task.id} [${task.done ? 'x' : ' '}] ${task.title}${task.due ? ` (hạn ${task.due})` : ''}`).join('\n');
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

function remove(args) {
  if (args.length !== 1) throw new Error(USAGE);
  const data = load();
  const task = findTask(data, args[0]);
  data.tasks = data.tasks.filter(item => item.id !== task.id);
  save(data);
  return `Đã xóa #${task.id}: ${task.title}`;
}

function main(args) {
  const [command, ...rest] = args;
  if (command === 'add') return add(rest);
  if (command === 'list' && rest.length === 0) return list();
  if (command === 'done' && rest.length === 1) return done(rest);
  if (command === 'rename') return rename(rest);
  if (command === 'delete') return remove(rest);
  throw new Error(USAGE);
}

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}


