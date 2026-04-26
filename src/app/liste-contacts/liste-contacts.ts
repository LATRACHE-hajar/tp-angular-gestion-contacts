import { Component, Input ,OnInit, OnDestroy, OnChanges, SimpleChanges, Output, EventEmitter} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-liste-contacts',
  imports: [CommonModule], // Nécessaire pour *ngIf et *ngFor
  templateUrl: './liste-contacts.html',
  styleUrl: './liste-contacts.css',
})
export class ListeContacts implements OnInit, OnChanges, OnDestroy{
  nombreAjouts: number = 0;
  // Reçoit le tableau de contacts depuis le parent
  @Input() contacts: Contact[] = [];

  dateChargement: string = '';
// constructor : UNIQUEMENT pour l'injection de services
constructor() {
console.log('[1] constructor() appelé');
// NE PAS accéder aux @Input() ici - ils ne sont pas encore remplis !
}
// ngOnInit : tout le reste de l'initialisation
ngOnInit(): void {
console.log('[2] ngOnInit() appelé');
console.log(` Contacts reçus : ${this.contacts.length}`);
// Enregistrer l'heure de chargement
this.dateChargement = new Date().toLocaleTimeString('fr-FR');
}

ngOnChanges(changes: SimpleChanges): void {
    // On vérifie si c'est bien la propriété "contacts" qui a changé
    if (changes['contacts']) {
      const avant = changes['contacts'].previousValue;
      const apres = changes['contacts'].currentValue;
      const premier = changes['contacts'].firstChange;

      console.log('ngOnChanges() appelé');
      console.log(' Premier appel ?', premier);
      console.log(' Avant :', avant?.length ?? 0, 'contact(s)');
      console.log(' Après :', apres?.length ?? 0, 'contact(s)');

      // On n'incrémente le compteur QUE si ce n'est pas le tout premier chargement
      if (!premier) {
        this.nombreAjouts++;
      }
    }
  }

// ngOnDestroy : libérer les ressources
ngOnDestroy(): void {
console.log('[3] ngOnDestroy() appelé — nettoyage');
}

@Output() contactSupprime = new EventEmitter<number>();
supprimer(index: number): void {
    if (confirm('Confirmer la suppression ?')) {
      // On envoie l'index au parent
      this.contactSupprime.emit(index);
    }
  }

recherche: string = '';
get contactsFiltres(): Contact[] {
if (!this.recherche.trim()) return this.contacts;
const terme = this.recherche.toLowerCase();
return this.contacts.filter(c =>
c.nom.toLowerCase().includes(terme) ||
c.email.toLowerCase().includes(terme)
);}

}