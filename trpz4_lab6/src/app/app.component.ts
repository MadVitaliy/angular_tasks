import { Component } from '@angular/core';

class Item {
  purchase: string;
  done: boolean;
  price: number;

  constructor(purchase: string, price: number) {

      this.purchase = purchase;
      this.price = price;
      this.done = false;
  }
}

class Song {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

class Album {
  name: string;
  year: number ;
  songs: Song[] = [];

 constructor(name: string, year: number) {
   this.year = year;
   this.name = name;
 }
 addSong(song: Song) : void {
  this.songs.push(song);
 }
}
class Artist {
  name: string;
  albums: Album [] = [];

  constructor(name: string) {
    this.name = name;
  }
  addAlbum(album: Album) : void {
    this.albums.push(album);
  }
}


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  purchase: string = '';
  text: string = '';
  done: boolean = true;
  price: number = 0;


  artistTempName1: string = 'Anacondaz';
  artistTempName2: string = this.artistTempName1;
  albumTempName1 : string = 'Перезвони мне +79995771202';
  tempYear : number = 2021;
  albumTempName2 : string = this.albumTempName1;
  songTempName : string = 'SOS';

  artists: Artist [];

  constructor(){
    this.artists = [
    new Artist('Architects'),
    new Artist('ТАйМСКВЕР'),
    new Artist('DETACH'),
    ];
    
    
    let songs: Song [] = [
      new Song('Death Is Not Defeat'),
      new Song('Hereafter'),
      new Song('Mortal After All'),
      new Song('Holy Hell'),
      new Song('Damnation'),
      new Song('Royal Beggars'),
      new Song('Modern Misery'),
      new Song('Dying to Heal'),
      new Song('The Seventh Circle'),
      new Song('Doomsday'),
      new Song('A Wasted Hymn'),
    ];
    let album: Album = new Album ('Holy Hell', 2018);
    songs.forEach(s => album.addSong(s));
    this.artists[0].addAlbum(album);

    songs = [
      new Song('Nihilist'),
      new Song('Deathwish'),
      new Song('Phantom Fear'),
      new Song('Downfall'),
      new Song('Gone with the Wind'),
      new Song('The Empty Hourglass'),
      new Song('A Match Made in Heaven'),
      new Song('Gravity'),
      new Song('All Love Is Lost'),
      new Song('From the Wilderness'),
      new Song('Memento Mori'),     
    ];
    album = new Album ('All Our Gods Have Abandoned', 2016);
    songs.forEach(s => album.addSong(s));
    this.artists[0].addAlbum(album);


    songs = [
      new Song('Крошечное Солнце'),
      new Song('Тени'),
      new Song('Реквием'),
      new Song('Из вечносолнечного льда'),
      new Song('Мой серый город'),
      new Song('Декабрь'),
      new Song('Космос молчит'),
      new Song('Я иду за тобой'),
      new Song('Декабрь (Аккустика)'),
    ];
    album = new Album ('Скафандр и бабочка', 2017);
    songs.forEach(s => album.addSong(s));
    this.artists[1].addAlbum(album);

    songs = [
      new Song('Chapter I'),
      new Song('Light up the Fire'),
      new Song('Razor'),
      new Song('DNA'),
      new Song('Chapter II'),
      new Song('Supernova'),
      new Song('We Are'),
      new Song('Let Us In'),
      new Song('Bridges'),
      new Song('Captain Speaking'),
      new Song('Chapter III'),
      new Song('Enso'),
      new Song('Cyanide'),
      new Song('Afterglow'),
      new Song('Lock and Load'),
      new Song('Sparks'),
      new Song('Passers By'),
      new Song('Chapter IV'),
      new Song('Made up of Light'),
    ];
    album = new Album ('D.R.A.M.A', 2017);
    songs.forEach(s => album.addSong(s));
    this.artists[2].addAlbum(album);

    this.artists.forEach(a => {
      console.log('Artist: ' + a.name);
      a.albums.forEach(al => {
        console.log('    Album: ' + al.name);
        console.log('    Songs:');
        al.songs.forEach(s => console.log('        Album: ' + s.name))
      })
    })
  }

  addArtist(name: string) : void {
    if (name == null || name.trim() == "" || name == null) {
      return;
    }
    for(let i:number = 0; i < this.artists.length; i ++) {
      if(this.artists[i].name == name.trim()) {
        console.log('Artist ' + name + 'already exists');
        return;
      }
        
    }
    this.artistTempName1 = name.trim();
    if(this.artistTempName2 != this.artistTempName1) {
      this.albumTempName1 = "";
      this.artistTempName2 = this.artistTempName1;
    }
    this.artists.push(new Artist(this.artistTempName1));
    
  }


  addAlbum(name: string, year: number, artist: string) : void {
    if (name == null || name.trim() == "" || name == null) {
      console.log('New album added: '+this.albumTempName1);
      return;
    }
    if (artist == null || artist.trim() == "" || artist == null) {
      console.log('New album added: '+this.albumTempName1);
      return;
    }

    let i;
    for(i = 0; i < this.artists.length; i ++) {
      if(this.artists[i].name == artist.trim())
        break;
    }
    if(i == this.artists.length){
      console.log('Artist '+artist + ' not found');
      return;
    }

    let j;
    for(j = 0; j < this.artists[i].albums.length; j ++) {
      if(this.artists[i].albums[j].name == name.trim()) {
        console.log('Artist '+this.artists[i].name + ' already has album: '+ this.artists[i].albums[j].name);
        return;
      }
    }
    
    this.artistTempName2 = artist.trim();
    this.albumTempName1 = name.trim();
    if(this.albumTempName2 != this.albumTempName1) {
      this.songTempName = "";
      this.albumTempName2 = this.albumTempName1;
    }
   
    this.artists[i].addAlbum(new Album(this.albumTempName1, year));
    console.log('New album added: '+this.albumTempName1);
  }


  addSong(songName:string, albumName: string) : void {
    if (songName == null || songName.trim() == "" || songName == null) {
      console.log('New album added: '+this.albumTempName1);
      return;
    }
    if (albumName == null || albumName.trim() == "" || albumName == null) {
      console.log('New album added: '+this.albumTempName1);
      return;
    }

    let i : number = 0;
    let j : number = 0;
    let albumFound : boolean = false;
    for(i = 0; i < this.artists.length; i ++) {
      for(j = 0; j < this.artists[i].albums.length; j ++) {
        if(this.artists[i].albums[j].name == albumName.trim()) {
          albumFound = true;
          break;
        }
      }
      if(albumFound) {
        break;
      }
    }

    if(!albumFound) {
      console.log('Album '+ albumName + 'not found');
      return;
    }

    for(var k = 0; k<this.artists[i].albums[j].songs.length; k++) {
      if(this.artists[i].albums[j].songs[k].name == songName.trim()) {
        console.log('Album '+this.artists[i].albums[j].name + ' already has song: '+ songName.trim());
        return;
      }
    }
    this.songTempName = songName;
    this.albumTempName2 = albumName;
    this.artists[i].albums[j].addSong(new Song(this.songTempName));

    console.log('Song ' + songName.trim()+ ' was added in album '+this.artists[i].albums[j].name);
  }

  items: Item[] =
      [
          { purchase: "Хлеб", done: false, price: 15.9 },
          { purchase: "Масло", done: false, price: 60 },
          { purchase: "Картофель", done: true, price: 22.6 },
          { purchase: "Сыр", done: false, price: 310 }
      ];

  addItem(text: string, price: number): void {

      if (text == null || text.trim() == "" || price == null)
          return;
      this.items.push(new Item(text, price));
  }
}

