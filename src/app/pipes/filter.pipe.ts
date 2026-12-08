import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from '../models/product/product.model';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iproduct[], searchProduct: string, searchCategory: string) {

    if(!searchProduct && !searchCategory){
      return value
    }
    if(searchProduct && !searchCategory){
      let searchFilteredArr : Iproduct[]  =   value.filter(p => p.name.toLowerCase().includes(searchProduct.toLowerCase()))
      console.log(searchProduct)
      return searchFilteredArr
    }
    if(!searchProduct  && searchCategory){
      let catFilterArr : Iproduct[]  = value.filter(p => p.category.toLowerCase() === searchCategory.toLowerCase())
      return catFilterArr
    }
    else{
      value = value.filter(p => p.name.toLowerCase().includes(searchProduct.toLowerCase()) && p.category.toLowerCase() === searchCategory.toLowerCase())
      return value
    }
    




  }
}
