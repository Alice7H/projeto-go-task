import { inject, Injectable } from "@angular/core";
import { Dialog } from '@angular/cdk/dialog';
import { TaskFormModalComponent } from "../components/task-form-modal/task-form-modal.component";
import { TaskCommentsModalComponent } from "../components/task-comments-modal/task-comments-modal.component";

@Injectable({
  providedIn: "root",
})
export class ModalControllerService {
  private readonly _dialog= inject(Dialog);
  private readonly modalSizeOptions = {
    maxWidth: '620px',
    height: '95%',
  };

  openNewTaskModal() {
    return this._dialog.open(TaskFormModalComponent, {
      ...this.modalSizeOptions,
      data: {
        mode: 'create'
      }
    });
  }

  openEditTaskModal(){
    return this._dialog.open(TaskFormModalComponent,{
      ...this.modalSizeOptions,
      data: {
        mode: 'edit'
      }
    }); 
  }

  openTaskCommentsModal(){
    return this._dialog.open(TaskCommentsModalComponent, {
      ...this.modalSizeOptions
    });
  }

}