import { Component, Input, signal, SimpleChanges } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
@Input({required: true}) duration = 0;
@Input({required: true}) message = '';
counter= signal(0);
counterRef :number | undefined

constructor(){

}
ngOnChanges(changes: SimpleChanges) {
  console.log('ngOnChanges');
  console.log('-'.repeat(10))
  console.log(changes);
  const duration = changes['duration'];
  console.log('duration',duration);
  if(duration && !duration.firstChange){
    this.doSomething()
  }
}

ngOnInit() {
console.log('ngOninit ');
  console.log('-'.repeat(10))
  console.log('duracion',this.duration);
  console.log('mensaje',this.message);
  this.counterRef = window.setInterval(()=>{
    console.log('interval')
    this.counter.update(n => n + 1);
  }, 2000);

}
ngAfterViewInit(): void {
  //para saber si los hijos ya fueron renderizados
  console.log('ngAfterViewInit ');
  console.log('-'.repeat(10))
  
}
ngOnDestroy(): void {
  //Called once, before the instance is destroyed.
  //Add 'implements OnDestroy' to the class.
  console.log('ngOnDestroy ');
  console.log('-'.repeat(10))
  window.clearInterval(this.counterRef)
}

doSomething(){
  console.log('change duration');

}
}
