// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// import { AiService } from '../../core/services/ai.service';
// import { NewsService } from '../../core/services/news.service';

// @Component({
//   selector: 'app-news-detail',
//   templateUrl: './news-detail.component.html'
// })
// export class NewsDetailComponent implements OnInit {
//   article: any = null;
//   summary = '';
//   context = '';
//   loadingSummary = false;
//   loadingContext = false;

//   constructor(
//     private route: ActivatedRoute,
//     private newsService: NewsService,
//     private aiService: AiService
//   ) {}

//   ngOnInit() {
//     const id = this.route.snapshot.paramMap.get('id')!;
//     this.newsService.getById(id).subscribe(a => this.article = a);
//   }

//   summarize() {
//     this.loadingSummary = true;
//     this.aiService.summarize(this.article._id).subscribe({
//       next: (res) => { this.summary = res.summary; this.loadingSummary = false; },
//       error: () => this.loadingSummary = false
//     });
//   }

//   getContext() {
//     this.loadingContext = true;
//     this.aiService.getContext(this.article._id).subscribe({
//       next: (res) => { this.context = res.context; this.loadingContext = false; },
//       error: () => this.loadingContext = false
//     });
//   }

//   share() {
//     this.newsService.share(this.article._id).subscribe();
//     if (navigator.share) {
//       navigator.share({ title: this.article.title, url: this.article.url });
//     } else {
//       navigator.clipboard.writeText(this.article.url);
//     }
//   }
// }