import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  searchTerm = '';

  articles = [
    {
      title: 'Understanding the difference between grid-template and grid-auto',
      date: 'Oct 09, 2018',
      content:
        'With all the new properties related to CSS Grid Layout, one distinction is the difference between grid-template-* and grid-auto-* properties.'
    },
    {
      title: 'Recreating the GitHub Contribution Graph with CSS Grid Layout',
      date: 'Nov 15, 2018',
      content:
        'Learn how to recreate the GitHub contribution graph using CSS Grid and some clever styling tricks.'
    },
    {
      title: 'Mastering Flexbox in Modern Web Design',
      date: 'Dec 10, 2018',
      content:
        'Flexbox allows developers to align and distribute space among items in a container.'
    }
  ];

  get filteredArticles() {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.articles;
    return this.articles.filter(a =>
      a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)
    );
  }

  highlight(text: string): string {
    if (!this.searchTerm) return text;
    const esc = this.searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${esc})`, 'gi'), '<mark>$1</mark>');
  }
}
