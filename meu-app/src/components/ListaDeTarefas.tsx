"use client"

import { useEffect, useState } from 'react';
import { tarefasMockadas } from '../data/tarefas';
import type { Tarefa } from '../types/Tarefa';

export default function Home() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTarefas(tarefasMockadas);
      setCarregando(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className={styles.principal}>
      <h1 className={styles.titulo}>Minhas Tarefas</h1>
      {carregando ? <p>Carregando...</p> : (
        <ul>
          {tarefas.map(tarefa => 
            <li 
              key={tarefa.id}
              className={styles.item}>
                {tarefa.id} - {tarefa.titulo}
            </li>
          )}
        </ul>
      )}
    </main>
  );
}

const styles = {
  principal: 'flex flex-col justify-center items-center h-screen p-2',
  titulo: 'font-bold pb-2',
  item: 'py-1'
};

