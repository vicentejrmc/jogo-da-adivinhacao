import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {
  ngOnInit(): void {
    this.numeroSecreto = this.ObterNumeroSecreto(1, 100);
  }
  public numeroDigitado: number = 1;
  public numeroSecreto: number = 0;
  public maximoTentativas: number = 0;

  public jogoEstaFinalizado: boolean = false;
  public dicaNumeroMaiorQue: number = 1;
  public dicaNumeroMenorQue: number = 100;
  public mensagemDerrota: string = "Você perdeu, mais sorte na proxima!"

  public adivinhar(): void
  {
    if(this.numeroDigitado < this.numeroSecreto)
      this.dicaNumeroMaiorQue = this.numeroDigitado;

    else if(this.numeroDigitado > this.numeroSecreto)
      this.dicaNumeroMenorQue = this.numeroDigitado;
     
    else
      this.jogoEstaFinalizado = true;
  };

  public reiniciar(): void
  {
    this.jogoEstaFinalizado = false;
    this.dicaNumeroMaiorQue = 1;
    this.dicaNumeroMenorQue = 100;
    this.numeroDigitado = 1;

    this.numeroSecreto = this.ObterNumeroSecreto(1, 100);
  }

  private ObterNumeroSecreto(min: number, max: number){
    const numeroAleatorio: number = Math.random() * 100; // o metodo Math, retorna numeros 0.123 por isso a necessidade de multiplicar por 100 para chegarmos no numero/valor/formato desejado (nesse caso)

    const numeroSecreto = Math.floor(numeroAleatorio); //como garnatia o floor arrendonda para um numero inteiro para baixo. ex 30.35 = 30, o metodo contraril a esse é o ceil

    console.log(numeroSecreto);

    return numeroSecreto; 
  }

}
