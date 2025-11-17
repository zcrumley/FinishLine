import CreateTaskList from "../components/CreateTaskList";
import TaskList from "../components/TaskList";

export default function AllListsPage({
  lists,
  onAddList,
  onUpdateList,
  onDeleteList
}) {
  function handleAddListHere(newList) {
    onAddList(newList);
  }

  return (
    <div className="text-white">

      {/* MAIN ADD LIST BUTTON */}
      <div className="mb-4">
        <CreateTaskList onAddList={handleAddListHere} />
      </div>

      {lists.length === 0 ? (
        <p>No lists yet. Use Add List above to create your first one.</p>
      ) : (
        lists.map(list => (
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
