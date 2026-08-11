import { useState } from 'react';
import { motion } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, Trash2 } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { useTasks } from '../contexts/TasksContext';

const COLUMNS = [
  { id: 'todo', title: 'To do' },
  { id: 'in-progress', title: 'In progress' },
  { id: 'done', title: 'Done' },
];

const PRIORITY_STYLES = {
  low: 'bg-ink-dim/20 text-ink-dim',
  medium: 'bg-amber/15 text-amber',
  high: 'bg-red-400/15 text-red-400',
};

export default function Kanban() {
  const { tasks, moveTask, deleteTasksBulk } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);

  const handleDragEnd = (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;
    moveTask(draggableId, destination.droppableId);
  };

  const handleClearDone = () => {
    const doneIds = tasks.filter((t) => t.status === 'done').map((t) => t.id);
    if (doneIds.length === 0) return;
    if (window.confirm(`Clear ${doneIds.length} completed tasks? This can't be undone.`)) {
      deleteTasksBulk(doneIds);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Kanban</h1>
          <p className="text-sm text-ink-dim">Drag cards between columns to update their status.</p>
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> New task
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map((col) => {
            const columnTasks = tasks.filter((t) => t.status === col.id);
            return (
              <Droppable droppableId={col.id} key={col.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-[60vh] rounded-2xl border p-3 transition-colors ${
                      snapshot.isDraggingOver ? 'border-brand-violet/50 bg-brand-violet/5' : 'border-base-border glass'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between px-1">
                      <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-xs text-ink-dim">{columnTasks.length}</span>
                        {col.id === 'done' && columnTasks.length > 0 && (
                          <button
                            type="button"
                            onClick={handleClearDone}
                            aria-label="Clear completed tasks"
                            className="text-ink-dim hover:text-red-400"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {columnTasks.map((task, index) => (
                        <Draggable draggableId={task.id} index={index} key={task.id}>
                          {(dragProvided, dragSnapshot) => (
                            <div
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                            >
                              <GlassCard
                                className={`p-3 ${dragSnapshot.isDragging ? 'shadow-glow' : ''}`}
                              >
                                <p className="text-sm text-ink">{task.title}</p>
                                <div className="mt-2 flex items-center gap-2">
                                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${PRIORITY_STYLES[task.priority]}`}>
                                    {task.priority}
                                  </span>
                                  {task.tags?.slice(0, 2).map((tag) => (
                                    <span key={tag} className="rounded-full bg-brand-violet/10 px-2 py-0.5 text-[11px] text-brand-violet">
                                      #{tag}
                                    </span>
                                  ))}
                                </div>
                              </GlassCard>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      {columnTasks.length === 0 && (
                        <p className="px-1 py-6 text-center text-xs text-ink-dim">Drop tasks here</p>
                      )}
                    </div>
                  </div>
                )}
              </Droppable>
            );
          })}
        </div>
      </DragDropContext>

      <TaskFormModal open={modalOpen} onClose={() => setModalOpen(false)} editingTask={null} />
    </motion.div>
  );
}