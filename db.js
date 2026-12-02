import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

// SQLite no celular. Na prévia web do Snack o SQLite não inicializa
// (suporte em alpha), então a web usa uma lista em memória.
const USA_SQLITE = Platform.OS !== 'web';

// ---------- SQLite (Android / iOS) ----------
let dbPromise = null;

function getDb() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync('tarefas.db');
      await db.execAsync(
        `CREATE TABLE IF NOT EXISTS tarefas (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          descricao TEXT NOT NULL,
          concluida INTEGER NOT NULL DEFAULT 0
        );`
      );
      return db;
    })().catch((e) => {
      dbPromise = null;
      throw e;
    });
  }
  return dbPromise;
}

// ---------- Memória (somente prévia web) ----------
let memoria = [];
let proximoId = 1;

export async function listarTarefas() {
  if (!USA_SQLITE) {
    return [...memoria].sort((a, b) => b.id - a.id);
  }
  const db = await getDb();
  return db.getAllAsync('SELECT * FROM tarefas ORDER BY id DESC');
}

export async function adicionarTarefa(descricao) {
  if (!USA_SQLITE) {
    memoria.push({ id: proximoId++, descricao, concluida: 0 });
    return;
  }
  const db = await getDb();
  await db.runAsync('INSERT INTO tarefas (descricao) VALUES (?)', descricao);
}

export async function alternarTarefa(id, concluidaAtual) {
  if (!USA_SQLITE) {
    memoria = memoria.map((t) =>
      t.id === id ? { ...t, concluida: concluidaAtual ? 0 : 1 } : t
    );
    return;
  }
  const db = await getDb();
  await db.runAsync(
    'UPDATE tarefas SET concluida = ? WHERE id = ?',
    concluidaAtual ? 0 : 1,
    id
  );
}

export async function excluirTarefa(id) {
  if (!USA_SQLITE) {
    memoria = memoria.filter((t) => t.id !== id);
    return;
  }
  const db = await getDb();
  await db.runAsync('DELETE FROM tarefas WHERE id = ?', id);
}