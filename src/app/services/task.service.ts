import { Injectable } from "@angular/core";
import { BehaviorSubject, map, tap } from "rxjs";
import { ITask } from "../interfaces/task.interface";
import { ITaskFormControls } from "../interfaces/task-form-controls.interface";
import { TaskStatusEnum } from "../enums/task-status.enum";
import { generateUniqueIdWithTimestamp } from "../utils/generate-unique-id-with-timestamp";
import { TaskStatus } from "../types/task-status.type";
import { IComment } from "../interfaces/comment.interface";

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // tarefas em a fazer
  private todoTask$ = new BehaviorSubject<ITask[]>(this.loadTasksFromLocalStorage(TaskStatusEnum.TODO));
  readonly todoTasks = this.todoTask$.asObservable().pipe(
    map((tasks)=> structuredClone(tasks)),
    tap((tasks)=> this.saveTasksOnLocalStorage(TaskStatusEnum.TODO, tasks)),
  );

  // tarefas em fazendo
  private doingTask$ = new BehaviorSubject<ITask[]>(this.loadTasksFromLocalStorage(TaskStatusEnum.DOING));
  readonly doingTasks = this.doingTask$.asObservable().pipe(
    map((tasks)=> structuredClone(tasks)),
    tap((tasks)=> this.saveTasksOnLocalStorage(TaskStatusEnum.DOING, tasks)),
  );

  // tarefas em concluído
  private doneTask$ = new BehaviorSubject<ITask[]>(this.loadTasksFromLocalStorage(TaskStatusEnum.DONE));
  readonly doneTasks = this.doneTask$.asObservable().pipe(
    map((tasks)=> structuredClone(tasks)),
    tap((tasks)=> this.saveTasksOnLocalStorage(TaskStatusEnum.DONE, tasks)),
  );

  addTask(taskInfos: ITaskFormControls){
    const newTask: ITask = {
      ...taskInfos,
      status: TaskStatusEnum.TODO,
      id: generateUniqueIdWithTimestamp(),
      comments: [],
    };

    const currentList = this.todoTask$.value;
    this.todoTask$.next([...currentList, newTask]);
  }

  updateTaskStatus(
    taskId: string, 
    taskCurrentStatus: TaskStatus, 
    taskNextStatus: TaskStatus
  ){
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const nextTaskList = this.getTaskListByStatus(taskNextStatus);
    const currentTask = currentTaskList.value.find((task) => task.id === taskId);

    if(currentTask){
      // atualizar o status a tarefa
      currentTask.status = taskNextStatus;
      
      // remover a tarefa da lista atual
      const currentTaskListWithoutTask = currentTaskList.value.filter(task => task.id !== taskId);
      currentTaskList.next([...currentTaskListWithoutTask]);

      // adicionar a tarefa na outra lista
      nextTaskList.next([...nextTaskList.value, { ...currentTask }]);
    }
  }

  updateTaskNameAndDescription(taskId: string, taskCurrentStatus: TaskStatus, newTaskName: string, newTaskDescription: string){
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const currentTaskIndex = currentTaskList.value.findIndex((task) => task.id === taskId);

    if(currentTaskIndex > -1){
      const updatedTaskList = [...currentTaskList.value];
      
      updatedTaskList[currentTaskIndex] = {
        ...updatedTaskList[currentTaskIndex],
        name: newTaskName,
        description: newTaskDescription,
      };

      currentTaskList.next(updatedTaskList);
    }
  }

  updateTaskComments(taskId: string, taskCurrentStatus: TaskStatus, newTaskComments: IComment[]){
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const currentTaskIndex = currentTaskList.value.findIndex((task) => task.id === taskId);

    if(currentTaskIndex > -1){
      const updatedTaskList = [...currentTaskList.value];
      updatedTaskList[currentTaskIndex] = {
        ...updatedTaskList[currentTaskIndex],
        comments: [...newTaskComments]
      }
      currentTaskList.next(updatedTaskList);
    }
  }

  deleteTask(taskId: string, taskCurrentStatus: TaskStatus){
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const newTaskList = currentTaskList.value.filter(task => task.id !== taskId);
    currentTaskList.next(newTaskList);
  }

  private loadTasksFromLocalStorage(key: string){
    try{
      const storedTasks = localStorage.getItem(key);
      return storedTasks ? JSON.parse(storedTasks) : [];
    }catch (error){
      console.error('Erro ao carregar tarefas do localStorage.', error);
      return [];
    }
  }

  private saveTasksOnLocalStorage(key: string, tasks: ITask[]){
    try{
      localStorage.setItem(key, JSON.stringify(tasks))
    }catch(error) {
      console.error('Erro ao salvar tarefas no localStorage. ', error);
    }
  }

  private getTaskListByStatus(taskStatus: TaskStatus){
    const taskListObj = {
      [TaskStatusEnum.TODO]: this.todoTask$, 
      [TaskStatusEnum.DOING]: this.doingTask$, 
      [TaskStatusEnum.DONE]: this.doneTask$, 
    };

    return taskListObj[taskStatus];
  }
}