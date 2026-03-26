import { Component, inject, Input } from '@angular/core';
import { ModalControllerService } from '../../services/modal-controller.service';
import { ITask } from '../../interfaces/task.interface';
import { TaskService } from '../../services/task.service';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-task-card',
  imports: [SlicePipe],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css'
})
export class TaskCardComponent {
  private readonly _taskService = inject(TaskService);
  private readonly _modalControllerService = inject(ModalControllerService);

  @Input({ required: true}) task!: ITask;

  openEditTaskModal(){
    const dialogRef = this._modalControllerService.openEditTaskModal({
      name: this.task.name , description: this.task.description
    });

    dialogRef.closed.subscribe((taskForm) => {
      console.log('Tarefa alterada: ', taskForm);
      console.log(this.task.status);

      if(taskForm){
        this._taskService.updateTaskNameAndDescription(
          this.task.id, 
          this.task.status, 
          taskForm.name, 
          taskForm.description
        )
      } 
    })
  }

  openTaskCommentsModal(){
    const dialogRef = this._modalControllerService.openTaskCommentsModal(this.task); 

     dialogRef.closed.subscribe((taskCommentsChanged)=> {
        if(taskCommentsChanged){
          //atualizar a lista de comentários de serviço
          this._taskService.updateTaskComments(this.task.id, this.task.status, this.task.comments)
        }
     });
  }

  deleteTask(){
    this._taskService.deleteTask(this.task.id, this.task.status);
  }
}
