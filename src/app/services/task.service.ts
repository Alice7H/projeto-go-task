import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { ITask } from "../interfaces/task.interface";

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // tarefas em a fazer
  private todoTask$ = new BehaviorSubject<ITask[]>([]);
  readonly todoTasks = this.todoTask$.asObservable();

  // tarefas em fazendo
  private doingTask$ = new BehaviorSubject<ITask[]>([]);
  readonly doingTasks = this.doingTask$.asObservable();

  // tarefas em concluído
  private doneTask$ = new BehaviorSubject<ITask[]>([]);
  readonly doneTasks = this.doneTask$.asObservable();

}