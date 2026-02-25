import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lesson14',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lesson14.component.html',
  styleUrls: ['./lesson14.component.css']
})
export class Lesson14Component {
  sections: { title: string; items: string[]; open: boolean; selected: boolean[] }[] = [
    {
      title: 'סלטים',
      items: ['חסה', 'טבולה', 'סלט יווני'],
      open: false,
      selected: [false, false, false]
    },
    {
      title: 'מנת פתיחה',
      items: ['מרק עגבניות', 'בורקס', 'בלינצעס'],
      open: false,
      selected: [false, false, false]
    },
    {
      title: 'מנה עיקרית',
      items: ['סטייק', 'עוף בגריל', 'שניצל'],
      open: false,
      selected: [false, false, false]
    },
    {
      title: 'תוספות',
      items: ['צ׳יפס', 'אורז', 'ירקות קלויים'],
      open: false,
      selected: [false, false, false]
    },
    {
      title: 'מנה אחרונה',
      items: ['סופלה  ', 'גלידת וניל', ' פודינג שוקולד'],
      open: false,
      selected: [false, false, false]
    }
  ];

  toggleSection(index: number) {
    this.sections[index].open = !this.sections[index].open;
  }

  onToggleItem(sectionIndex: number, itemIndex: number, checked: boolean) {
    this.sections[sectionIndex].selected[itemIndex] = checked;
  }

  countSelected(section: { selected: boolean[] }) {
    return section.selected.filter(Boolean).length;
  }
}
