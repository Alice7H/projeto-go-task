import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true,
  pure: true
})
export class TimeAgoPipe implements PipeTransform {

  transform(value: Date, now: number): string {
    const past = new Date(value).getTime();

    const minutes = Math.floor((now - past) / 60000);

    if (minutes < 1) return 'alguns seg atrás';

    if (minutes < 60) return `${minutes} min atrás`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h atrás`;

    const days = Math.floor(hours / 24);
    return `${days}d atrás`;

    const weeks = Math.floor(days / 7);
    if (weeks < 4) return `${weeks}sem atrás`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months}meses atrás`;

    const years = Math.floor(days / 365);
    return `${years}a atrás`;
  }

}
