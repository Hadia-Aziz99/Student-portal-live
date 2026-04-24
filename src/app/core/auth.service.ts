import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
    email: string;
    name: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly USER_KEY = 'student_portal_user_v2';

    private loggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
    public isLoggedIn$: Observable<boolean> = this.loggedInSubject.asObservable();

    constructor() { }

    private hasToken(): boolean {
        return !!localStorage.getItem(this.USER_KEY);
    }

    /**
     * Handles user login logic
     * @param email For user's email
     * @param password For user's password
     * @returns true if login is successful, false otherwise
     */
    public login(email: string, password: string): boolean {
        if (email === 'student@university.edu' && password === 'student123') {
            const user: User = {
                email: email,
                name: 'Hadia Aziz'
            };

            localStorage.setItem(this.USER_KEY, JSON.stringify(user));

            this.loggedInSubject.next(true);
            return true;
        }

        return false;
    }

    public logout(): void {
        localStorage.removeItem(this.USER_KEY);
        this.loggedInSubject.next(false);
    }
    public isLoggedIn(): boolean {
        return this.hasToken();
    }
    public getUser(): User | null {
        const userJson = localStorage.getItem(this.USER_KEY);
        if (userJson) {
            try {
                return JSON.parse(userJson);
            } catch (error) {
                console.error('Error parsing user data', error);
                return null;
            }
        }
        return null;
    }
}
