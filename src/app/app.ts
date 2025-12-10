import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule, Validator,FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('interview-project');

  userForm:FormGroup;

  constructor(private fb:FormBuilder){
    this.userForm = this.fb.group({
      fullName:['', Validators.required],
      email:['',[Validators.required, Validators.email]],
      mobile:['',[Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      age:[null,[Validators.required,Validators.min(18),Validators.max(60)]],
      address: this.fb.group({
        line1:['',Validators.required],
        city:['', Validators.required],
        pincode:['',[Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
      }),
      skills: this.fb.array([])
    });

  }

  get skills(): FormArray{
    return this.userForm.get('skills') as FormArray;
  }

  addSkill(){
    this.skills.push(
      this.fb.group({
        skillName:['', Validators.required],
        exprience:['', [
          Validators.required,
          Validators.min(0),
          Validators.max(20),
          Validators.pattern(/^[0-9]+$/)
        ]]
      })
    )
  }

  removeSkill(i:number){
    this.skills.removeAt(i)
  }

  onSubmit(){
    console.log('personal Details: ',this.userForm.value.fullName,this.userForm.value.email, this.userForm.value.mobile, this.userForm.value.age)
    console.log('Address: ', this.userForm.value.address );
    console.log('Skills: ', this.userForm.value.skills);
    this.summary = this.userForm.value;
  }

  summary:any = null;
}
