import { Component, OnInit } from '@angular/core';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { ListeContacts } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireContact, ListeContacts],
template: `
<div>
      <h1>Gestionnaire de Contacts</h1>
      
      <app-formulaire-contact (contactSauvegarde)="ajouterContact($event)"></app-formulaire-contact>

      <hr>

      <app-liste-contacts [contacts]="mesContacts"></app-liste-contacts>
    </div>
`
})

export class App implements OnInit{
  title = 'gestion-contacts';
  mesContacts: Contact[] = [];
  // constructor : injection uniquement (vide ici)
constructor() { }
// ngOnInit : initialisation des données
ngOnInit(): void {
// Pré-remplir avec 2 contacts démo
this.mesContacts = [
{ nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
{ nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
];
console.log('AppComponent initialisé avec', this.mesContacts.length, 'contacts');
}
  ajouterContact(contact: Contact): void {
    this.mesContacts.push(contact);
    console.log('Contact ajouté :', contact);
  }

  supprimerContact(index: number): void {
this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
console.log(`Contact ${index} supprimé. Reste : ${this.mesContacts.length}`);
}
}
