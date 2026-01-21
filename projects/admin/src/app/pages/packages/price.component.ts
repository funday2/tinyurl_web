import { Component, Input, OnInit } from "@angular/core";
import {  FormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { Price } from "projects/admin/src/core/models/package";

@Component({
  selector: 'package-price-form',
  templateUrl: './price.component.html',
  styleUrls: []
})
export class PriceFormComponent implements OnInit {
  @Input() priceForm!: UntypedFormGroup;
  @Input() prices: Price[] | undefined = undefined;

  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.priceForm.addControl('prices', this._formBuilder.array([]));
    if (this.prices){
      for(const item of this.prices){
        const priceGroup = this._formBuilder.group({
          duration: [item.duration, [Validators.required]],
          current: [item.current, [Validators.required]]
        });
        this.pricesControls.push(priceGroup);
      }
    }else{
      this.addPrice()
      return
    } 
  }

  get pricesControls(): FormArray {
    return this.priceForm.get('prices') as FormArray;
  }

  addPrice(): void {
    const priceGroup = this._formBuilder.group({
      duration: [1, [Validators.required]],
      current: [1, [Validators.required]]
    });
    this.pricesControls.push(priceGroup);
  }

  removePrice(index: number): void {
    this.pricesControls.removeAt(index);
  }
}