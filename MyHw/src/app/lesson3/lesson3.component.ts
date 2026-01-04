import { preserveWhitespacesDefault } from '@angular/compiler';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lesson3',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './lesson3.component.html',
  styleUrl: './lesson3.component.css'
})
export class Lesson3Component {
  lable = "";
  keyText(e: any) {
    this.lable = "חובה להכניס כתובת מייל"
  }
  onLeave(e: any) {
    this.lable = ""
  }

  mailAddress = "";
  englishLetters = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'z', 'x', 'c', 'v', 'b', 'n', 'm'];
  hebrewLetters = ['/', "'", 'ק', 'ר', 'א', 'ט', 'ו', 'ן', 'ם', 'פ', 'ש', 'ד', 'ג', 'כ', 'ע', 'י', 'ח', 'ל', 'ך', 'ז', 'ס', 'ב', 'ה', 'נ', 'מ', 'צ'];

  changeMail(event: any) {
    let letter = event.key;
 if (this.isletter(letter)) {
      let index = this.hebrewLetters.indexOf(letter);
      if (index > -1 ) {
        letter = this.englishLetters[index];
      }
      this.mailAddress += letter
    }
  }
  text="";
  enter(e:any){
    
   this.text="כתובת המייל שנקלטה היא:"+this.mailAddress;
  }
  new_text="";
  click(){
   this.new_text="כתובת המייל שנקלטה היא:"+this.mailAddress+"@gmail.com"
  }
  isletter(letter: string): boolean {
    const a = ["!", "#", "$", "%", "&", "'", "*", "+", "-", "/", "=", "?", "^", "_", "{", "|", "}", "~","."];
    return this.englishLetters.includes(letter) || this.hebrewLetters.includes(letter) || /^\d$/.test(letter) || a.includes(letter);
  }
}
