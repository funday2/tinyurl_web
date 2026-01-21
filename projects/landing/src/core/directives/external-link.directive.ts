import { Directive, Input, Optional } from "@angular/core";
import { RouterLinkWithHref } from "@angular/router";

@Directive({
  selector: '[externalLink]'
})
export class RouterExternalLinkDirective {
  @Input() externalLink: string = '';

  constructor(
    @Optional() private link: RouterLinkWithHref
  ) {
    if (!link) {
      return;
    }

    const onClick = link.onClick;
    link.onClick = (...args) => {
      if (this.externalLink) {
        window.location.href = this.externalLink;
        return false;
      } else {
        return onClick.apply(link, args);
      }
    }
  }
}