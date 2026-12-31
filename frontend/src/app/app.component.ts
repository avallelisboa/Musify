import { Component, OnInit } from '@angular/core';
import User from './models/User';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  public title = 'Musify';
  public user:User | null = null;
  public token;
  public errorMessage:string = "";

  constructor(
    private _userService:UserService
  ){
    this.token = '';
  }

  ngOnInit():void{
    this.user = this._userService.CheckSession();
  }

  userEvent(value:User): void{
    this.user = value;
  }
  tokenEvent(value:string): void{
    this.token = value;
  }
  errorMessageEvent(value:string): void{
    this.errorMessage =  value;
  }

  logoutEvent(value:string): void{
    this.token = value;
    
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    this.user = null;
  }
}
