import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MateriasCiclo } from './materias-ciclo';

describe('MateriasCiclo', () => {
  let component: MateriasCiclo;
  let fixture: ComponentFixture<MateriasCiclo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MateriasCiclo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MateriasCiclo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
