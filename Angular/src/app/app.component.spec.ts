import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,');

    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should render the chart with the SVG patterns applied', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();

    const element: HTMLElement = fixture.nativeElement;
    const fills = Array.from(element.querySelectorAll('.dxc-chart .dxc-series [fill]'), (node) => node.getAttribute('fill'));

    expect(fills).toEqual(expect.arrayContaining([
      'url(#Gradient1)',
      'url(#Gradient2)',
      'url(#Gradient3)',
      'url(#Pattern1)',
      'url(#PointImage)',
      'url(#TriangleSvg)',
    ]));
  });
});
