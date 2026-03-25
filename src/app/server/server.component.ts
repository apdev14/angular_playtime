import {Component} from '@angular/core';

// pass object to configure decorator
@Component({
    selector: 'app-server',
    templateUrl: './server.component.html' 
})
export class ServerComponent {
    serverId: number = 10;
    serverStatus: string = 'offline';

    /*
    can use method: 
    getServerStatus() {
        return this.serverStatus;
    }
    */
}