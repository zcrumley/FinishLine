import CreateTaskList from "../components/CreateTaskList";
import TaskList from "../components/TaskList";

export default function HomePage({
  lists,
  onAddList,
  onUpdateList,
  onDeleteList
}) {

  /***************************************************
   * UPDATED:
   * Removed the old "stackedIds" logic.
   * HomePage now shows ALL lists directly from props.
   * This fixes the issue where lists disappeared
   * after logging out and back in.
   ***************************************************/

  return (
    <div className="text-white">

      {/* MAIN ADD LIST FORM */}
      <div className="mb-4">
        <CreateTaskList onAddList={onAddList} />
      </div>

      {/* WELCOME MESSAGE OR LISTS */}
      {lists.length === 0 ? (
        <p>
          Welcome to FinishLine!
          Use the Add List button above to begin creating task lists.
        </p>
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
