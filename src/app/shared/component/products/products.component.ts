import { Component, ElementRef, ViewChild } from '@angular/core';
import { Iproduct } from '../../models/product';
import { productArr } from '../../const/productdata';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {

  productArrs: Array<Iproduct> = productArr
editid!:string

  constructor(private _snackbar:MatSnackBar) { }

  @ViewChild('productname') productname!: ElementRef
  @ViewChild('productdecription') productdecription!: ElementRef
  @ViewChild('producturl') producturl!: ElementRef
  @ViewChild('productrating') productrating!: ElementRef

iseditemode:boolean=false


  onaddproduct() {
     if (this.productname.nativeElement.value.length === 0) return;
    let obj: Iproduct = {
      id: Date.now().toString(),
      name: this.productname.nativeElement.value,
      description: this.productdecription.nativeElement.value,
      imageUrl: this.producturl.nativeElement.value,
      rating: this.productrating.nativeElement.value

    }
this.productname.nativeElement.value=''
    this.productdecription.nativeElement.value=''
      this.producturl.nativeElement.value=''
  this.productrating.nativeElement.value=''


  this.productArrs.unshift(obj)
  this._snackbar.open(`product is added successfully`,"Close",{
    horizontalPosition:"left",
    verticalPosition:"top",
    duration:3000
  })


  }

trackById(_index:number,p:Iproduct){
  return p.id
}

onremove(id:string){
  let getindex=this.productArrs.findIndex(a=>a.id===id)
  this.productArrs.splice(getindex,1)

  this._snackbar.open(`product is deleted successfully`,"Close",{
    horizontalPosition:"left",
    verticalPosition:"top",
    duration:3000
  })
}

onedit(p:Iproduct){

  this.productname.nativeElement.value=p.name,
  this.productdecription.nativeElement.value=p.description,
  this.producturl.nativeElement.value=p.imageUrl,
  this.productrating.nativeElement.value=p.rating
  this.editid=p.id
  this.iseditemode=true

}

onupdate(){

   if (this.productname.nativeElement.value.length === 0) return;
    let updateobj: Iproduct = {
      id: this.editid,
      name: this.productname.nativeElement.value,
      description: this.productdecription.nativeElement.value,
      imageUrl: this.producturl.nativeElement.value,
      rating: this.productrating.nativeElement.value

    }

    let getindex = this.productArrs.findIndex(a=>a.id===this.editid)

    this.productArrs[getindex]=updateobj

this.productname.nativeElement.value=''
    this.productdecription.nativeElement.value=''
      this.producturl.nativeElement.value=''
  this.productrating.nativeElement.value=''


  this._snackbar.open(`product is updated  successfully`,"Close",{
    horizontalPosition:"left",
    verticalPosition:"top",
    duration:3000
  })
this.iseditemode=false
}

}
