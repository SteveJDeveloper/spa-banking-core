import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.local';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = environment.apiUrl + '/report';

  generateReport(accountId: string, fechaDesde: string, fechaHasta: string) {
    const params = new HttpParams()
      .set('accountId', accountId)
      .set('from', fechaDesde)
      .set('to', fechaHasta);

    return this._http.get(this._apiUrl + '/pdf', { params, responseType: 'text' });
  }
}
