import { useState } from "react";
import CreateTaskList from "../components/CreateTaskList";
import TaskList from "../components/TaskList";

export default function HomePage({
  lists,
  onAddList,
  onUpdateList,
  onDeleteList
}) {
  const [stackedIds, setStackedIds] = useState([]);

  function handleAddListHere(newList) {
    onAddList(newList);
    setStackedIds(prev => [...prev, newList.id]);
  }

  const stackedLists = stackedIds
    .map(id => lists.find(l => l.id === id))
    .filter(Boolean);

  return (
    <div className="text-white">

      {/* MAIN ADD LIST FORM */}
      <div className="mb-4">
        <CreateTaskList onAddList={handleAddListHere} />
      </div>

      {/* WELCOME MESSAGE */}
      {stackedLists.length === 0 ? (
        <p>
          Welcome to FinishLine!  
          Use the Add List button above to begin creating task lists.
        </p>
      ) : (
        stackedLists.map(list => (
          <div key={list.id} className="mb-4">
            <TaskList
              list={list}
              onUpdateList={onUpdateList}
              onDeleteList={() => onDeleteList(list.id)}
            />
          </div>
        ))
      )}
    </div>
  );
}
