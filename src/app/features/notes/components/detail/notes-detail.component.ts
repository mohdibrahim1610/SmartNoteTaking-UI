import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Note } from '../../../../core/models/note.model';
import { NoteService } from '../../services/note.service';

@Component({
  selector: 'app-notes-detail',
  templateUrl: './notes-detail.component.html',
  styleUrls: ['./notes-detail.component.scss']
})
export class NotesDetailComponent implements OnInit {
  note?: Note;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.noteService.getById(id).subscribe({
      next: n => { this.note = n; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  edit(): void { this.router.navigate(['/notes', this.note!.id, 'edit']); }
  back(): void { this.router.navigate(['/notes']); }
}
