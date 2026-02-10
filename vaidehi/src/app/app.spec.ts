import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'; // Fixed: Changed 'App' to 'AppComponent'

describe('AppComponent', () => { // Fixed: Renamed to match the class
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent], // Fixed: Using the correct exported member
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the 404 header initially', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // Updated: Checking for '404' which is your new initial state
    expect(compiled.querySelector('h1')?.textContent).toContain('404');
  });

  it('should transition to the invitation when Refresh is clicked', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    // Simulate clicking the refresh button
    const button = fixture.nativeElement.querySelector('.btn-primary');
    button.click();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    // Verify the "Will you be my Valentine?" text appears
    expect(compiled.querySelector('h2')?.textContent).toContain('Will you be my Valentine?');
  });
});
