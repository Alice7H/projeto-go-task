import { inject, Injectable } from "@angular/core";
import { Dialog } from '@angular/cdk/dialog';
import { TaskFormModalComponent } from "../components/task-form-modal/task-form-modal.component";
import { TaskCommentsModalComponent } from "../components/task-comments-modal/task-comments-modal.component";
import { ITaskFormControls } from "../interfaces/task-form-controls.interface";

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
        mode: 'create',
        formValues : {
          name: '',
          description: '',
        }
      }
    });
  }

  openEditTaskModal(formValues: ITaskFormControls){
    return this._dialog.open(TaskFormModalComponent,{
      ...this.modalSizeOptions,
      data: {
        mode: 'edit',
        formValues
      }
    }); 
  }

  openTaskCommentsModal(){
    return this._dialog.open(TaskCommentsModalComponent, {
      ...this.modalSizeOptions
    });
  }

}