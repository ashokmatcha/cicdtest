sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"riskmanagement/test/integration/pages/RisksList",
	"riskmanagement/test/integration/pages/RisksObjectPage"
], function (JourneyRunner, RisksList, RisksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('riskmanagement') + '/test/flpSandbox.html#riskmanagement-tile',
        pages: {
			onTheRisksList: RisksList,
			onTheRisksObjectPage: RisksObjectPage
        },
        async: true
    });

    return runner;
});

