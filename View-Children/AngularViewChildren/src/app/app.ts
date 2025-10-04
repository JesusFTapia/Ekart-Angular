import { ViewChild } from '@angular/core';
import { QueryList } from '@angular/core';
import { ViewChildren } from '@angular/core';
import { Component, ElementRef, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularViewChildren');
  fullName: string ='';
  @ViewChildren('inputEl') inputElements:QueryList<ElementRef>;

  show(){
    let name=''
    this.inputElements.forEach((el) => {
      name += el.nativeElement.value + ' '
    });
    this.fullName = name.trim();
  }

}
