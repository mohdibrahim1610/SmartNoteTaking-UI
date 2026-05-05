import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserProfile } from '../../../../core/models/userprofile.model';
import { UserprofileService } from '../../services/userprofile.service';

@Component({
  selector: 'app-userprofiles-detail',
  templateUrl: './userprofiles-detail.component.html',
  styleUrls: ['./userprofiles-detail.component.scss']
})
export class UserprofilesDetailComponent implements OnInit {
  profile?: UserProfile;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userprofileService: UserprofileService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.userprofileService.getById(id).subscribe({
      next: p => { this.profile = p; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  edit(): void { this.router.navigate(['/userprofiles', this.profile!.userId, 'edit']); }
  back(): void { this.router.navigate(['/userprofiles']); }
}
