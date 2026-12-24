import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the export buttons, the grid and the chart', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(element.querySelectorAll('.buttons-container .dx-button-text'), (button) => button.textContent);
    expect(buttons).toEqual(['Export to PDF', 'Export to Excel']);
    expect(element.querySelector('.dx-datagrid')).toBeTruthy();
    expect(element.querySelector('dx-chart svg')).toBeTruthy();
  });
});
