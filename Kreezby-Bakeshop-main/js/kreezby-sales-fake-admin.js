/**
 * Clearly labeled example route sheets used only when admin sales history has no real data.
 */
(function () {
  'use strict';

  function dateOffset(days) {
    var date = new Date();
    date.setDate(date.getDate() + days);
    return date.getFullYear() + '-' +
      ('0' + (date.getMonth() + 1)).slice(-2) + '-' +
      ('0' + date.getDate()).slice(-2);
  }

  function entry(name, slug, collected, cons, cod) {
    return {
      retailerName: name,
      accountName: name,
      retailerSlug: slug,
      retailerArea: 'Demo Route',
      accountReceivable: 0,
      cons: cons,
      cod: cod,
      staff: 0,
      check: 0,
      f: 0,
      po: 0,
      replaced: 0,
      expired: 0,
      collected: collected,
      isDemoData: true
    };
  }

  function report(id, date, entries, expense) {
    return {
      id: id,
      source: 'demo',
      areaLabel: 'Demo Route',
      reportDate: date,
      totalExpense: expense,
      entries: entries,
      notes: 'Fictional Example Route Sheet. Not A Real Collection.',
      isDemoData: true
    };
  }

  var firstDate = dateOffset(-2);
  var secondDate = dateOffset(-1);
  var reports = [
    report('KZ-DEMO-ROUTE-001', firstDate, [
      entry('Demo Shop 01', 'demo-shop-01', 680, 2, 1),
      entry('Demo Shop 02', 'demo-shop-02', 420, 1, 1),
      entry('Demo Shop 03', 'demo-shop-03', 510, 2, 0)
    ], 100),
    report('KZ-DEMO-ROUTE-002', secondDate, [
      entry('Demo Shop 01', 'demo-shop-01', 500, 2, 0),
      entry('Demo Shop 04', 'demo-shop-04', 260, 1, 0)
    ], 60)
  ];

  window.KREEZBY_ADMIN_TEST_SALES = {
    importedAt: new Date().toISOString(),
    dateRange: { from: firstDate, to: secondDate },
    sources: { demo: { from: firstDate, to: secondDate } },
    note: 'DEMO DATA — Fictional Route Sheets For Dashboard Examples Only.',
    isTestData: true,
    adminOnly: true,
    dataset: 'demo',
    dailyReports: reports,
    sales: []
  };
})();
