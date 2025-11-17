import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import CreateTaskList from "../components/CreateTaskList";
import TaskList from "../components/TaskList";

export default function TaskListPage({
  lists,
  onAddList,
  onUpdateList,
  onDeleteList
}) {
  const { listId } = useParams();

  const baseList = lists.find(l => l.id.toString() === listId);
  const [stackedIds, setStackedIds] = useState([]);

  // Reset stacking when the base list changes
  useEffect(() => {
    setStackedIds([]);
  }, [listId]);

  if (!baseList) {
    return <p className="text-white">List not found.</p>;
  }

  function handleAddListHere(newList) {
    onAddList(newList);
    setStackedIds(prev => [...prev, newList.id]);
  }

  const stackedLists = stackedIds
    .map(id => lists.find(l => l.id === id))
    .filter(Boolean);

  return (
    <div className="text-white">

      {/* MAIN ADD LIST BUTTON */}
      <div className="mb-4">
        <CreateTaskList onAddList={handleAddListHere} />
      </div>

      {/* BASE LIST */}
      <div className="mb-4">
        <TaskList
          list={baseList}
          onUpdateList={onUpdateList}
          onDeleteList={() => onDeleteList(baseList.id)}
        />
      </div>

      {/* STACKED LISTS */}
      {stackedLists.map(list => (
        <div key={list.id} className="mb-4">
          <TaskList
            list={list}
            onUpdateList={onUpdateList}
            onDeleteList={() => onDeleteList(list.id)}
          />
        </div>
      ))}
    </div>
  );
}
