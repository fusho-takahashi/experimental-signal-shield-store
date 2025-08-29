import { Component, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { SessionService } from './store/store';

@Component({
  selector: 'app-root',
  template: `
    @if(sessionState().isLoggedIn){
      <p class="welcome-message">
        ようこそ、<strong>{{ sessionState().user?.name }}</strong> さん！
      </p>
      <button (click)="logout()">ログアウト</button>
    }@else{
      <p>ログインしていません</p>
      <button (click)="login()">ログイン</button>
    }
    <hr>
    <button (click)="tryToMutateState()">状態の直接書き換えを試す（エラーが発生します）</button>
  `,
  styles: `
    :host {
      display: block;
      border: 1px solid #ccc;
      padding: 16px;
      border-radius: 8px;
      text-align: center;
    }
    .welcome-message {
      font-size: 1.2em;
    }
  `,
})
export class App {
  private sessionService = inject(SessionService);

  protected sessionState = this.sessionService.state;

  login() {
    const userName = 'Takahashi';
    const fakeToken = 'jwt-token-string-12345';
    this.sessionService.login(userName, fakeToken);
    console.log('ログインしました。');
  }

  logout() {
    this.sessionService.logout();
    console.log('ログアウトしました。');
  }

  tryToMutateState() {
    try {
      this.sessionState().user!.name = 'Hacker';
    } catch (e) {
      console.error('状態の直接書き換えに失敗しました:', e);
    }
  }
}

bootstrapApplication(App);
