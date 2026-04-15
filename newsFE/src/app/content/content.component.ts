import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss'
})
export class ContentComponent {
  selectedIndex = 0;
newsGenres = ['All News','Technology','Business','Politics','Sports','Entertainment','Health','Science'];
news = [
  {
    source: 'TechNews Daily',
    postedTime: '2 hours ago',
    category: 'Technology',
    headline: 'AI Breakthrough: New Model Achieves Human-Level Performance',
    content: 'Researchers have announced a major breakthrough in artificial intelligence, with a new model achieving performance levels that match or exceed human capabilities in several complex tasks. This development marks a significant milestone in the field of machine learning. The new model, developed by a team of scientists at leading research institutions, was trained on an unprecedented amount of data and uses novel architectural innovations that allow it to process information more efficiently than previous systems.'
  }, 
  {
    source: 'Business Daily',
    postedTime: '5 hours ago',
    category: 'Technology',
    headline: 'Global Markets Rally On Economic Data',
    content: 'Researchers have announced a major breakthrough in artificial intelligence, with a new model achieving performance levels that match or exceed human capabilities in several complex tasks. This development marks a significant milestone in the field of machine learning. The new model, developed by a team of scientists at leading research institutions, was trained on an unprecedented amount of data and uses novel architectural innovations that allow it to process information more efficiently than previous systems.'
  },
   {
    source: 'TechNews Daily',
    postedTime: '2 hours ago',
    category: 'Technology',
    headline: 'AI Breakthrough: New Model Achieves Human-Level Performance',
    content: 'Researchers have announced a major breakthrough in artificial intelligence, with a new model achieving performance levels that match or exceed human capabilities in several complex tasks. This development marks a significant milestone in the field of machine learning. The new model, developed by a team of scientists at leading research institutions, was trained on an unprecedented amount of data and uses novel architectural innovations that allow it to process information more efficiently than previous systems.'
  },
  {
    source: 'TechNews Daily',
    postedTime: '2 hours ago',
    category: 'Technology',
    headline: 'AI Breakthrough: New Model Achieves Human-Level Performance',
    content: 'Researchers have announced a major breakthrough in artificial intelligence, with a new model achieving performance levels that match or exceed human capabilities in several complex tasks. This development marks a significant milestone in the field of machine learning. The new model, developed by a team of scientists at leading research institutions, was trained on an unprecedented amount of data and uses novel architectural innovations that allow it to process information more efficiently than previous systems.'
  }, 
  {
    source: 'Business Daily',
    postedTime: '5 hours ago',
    category: 'Technology',
    headline: 'Global Markets Rally On Economic Data',
    content: 'Researchers have announced a major breakthrough in artificial intelligence, with a new model achieving performance levels that match or exceed human capabilities in several complex tasks. This development marks a significant milestone in the field of machine learning. The new model, developed by a team of scientists at leading research institutions, was trained on an unprecedented amount of data and uses novel architectural innovations that allow it to process information more efficiently than previous systems.'
  },
   {
    source: 'TechNews Daily',
    postedTime: '2 hours ago',
    category: 'Technology',
    headline: 'AI Breakthrough: New Model Achieves Human-Level Performance',
    content: 'Researchers have announced a major breakthrough in artificial intelligence, with a new model achieving performance levels that match or exceed human capabilities in several complex tasks. This development marks a significant milestone in the field of machine learning. The new model, developed by a team of scientists at leading research institutions, was trained on an unprecedented amount of data and uses novel architectural innovations that allow it to process information more efficiently than previous systems.'
  }
]
}
