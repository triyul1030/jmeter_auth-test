/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 20.237484424246865, "KoPercent": 79.76251557575313};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.022410760096752913, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.10795454545454546, 500, 1500, "get activate_tfa-0"], "isController": false}, {"data": [0.14583333333333334, 500, 1500, "get activate_tfa-1"], "isController": false}, {"data": [0.025225225225225224, 500, 1500, "post auth tfa"], "isController": false}, {"data": [0.03496503496503497, 500, 1500, "get logout-0"], "isController": false}, {"data": [5.405405405405405E-4, 500, 1500, "get register"], "isController": false}, {"data": [0.053613053613053616, 500, 1500, "get logout-1"], "isController": false}, {"data": [0.01864864864864865, 500, 1500, "post login tfa"], "isController": false}, {"data": [0.031011969532100107, 500, 1500, "get auth 2fa-1"], "isController": false}, {"data": [0.03373231773667029, 500, 1500, "get auth 2fa-0"], "isController": false}, {"data": [0.008648648648648649, 500, 1500, "get activate_tfa"], "isController": false}, {"data": [0.0045945945945945945, 500, 1500, "get logout"], "isController": false}, {"data": [0.27639751552795033, 500, 1500, "post login tfa-0"], "isController": false}, {"data": [0.002072072072072072, 500, 1500, "get captcha"], "isController": false}, {"data": [0.014954954954954955, 500, 1500, "post register"], "isController": false}, {"data": [1.8018018018018018E-4, 500, 1500, "get login tfa"], "isController": false}, {"data": [0.2722567287784679, 500, 1500, "post login tfa-1"], "isController": false}, {"data": [0.3322784810126582, 500, 1500, "post auth tfa-0"], "isController": false}, {"data": [0.339662447257384, 500, 1500, "post auth tfa-1"], "isController": false}, {"data": [0.02972972972972973, 500, 1500, "get login"], "isController": false}, {"data": [0.010869565217391304, 500, 1500, "get home-1"], "isController": false}, {"data": [0.014302059496567507, 500, 1500, "get home-0"], "isController": false}, {"data": [0.004864864864864865, 500, 1500, "get auth 2fa"], "isController": false}, {"data": [0.03342342342342342, 500, 1500, "post verify captcha"], "isController": false}, {"data": [0.003481894150417827, 500, 1500, "get login tfa-1"], "isController": false}, {"data": [0.0013513513513513514, 500, 1500, "get home"], "isController": false}, {"data": [0.012792792792792792, 500, 1500, "get /"], "isController": false}, {"data": [0.1190807799442897, 500, 1500, "get login tfa-0"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 81858, 65292, 79.76251557575313, 4451.7412226050365, 0, 134292, 5192.0, 10839.200000000012, 60330.10000000001, 89578.98000000001, 497.5807235946314, 1475.984227214428, 16.965583010281925], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["get activate_tfa-0", 528, 0, 0.0, 9912.066287878792, 5, 87133, 5992.0, 14508.300000000008, 44397.19999999998, 84702.86000000003, 3.2756984124029853, 1.1724420820227437, 0.40946230155037316], "isController": false}, {"data": ["get activate_tfa-1", 528, 173, 32.765151515151516, 8002.73674242424, 3, 78075, 5070.5, 13184.0, 31835.0, 78071.0, 3.513324683102106, 18.772671767391955, 0.2675905363143361], "isController": false}, {"data": ["post auth tfa", 5550, 5175, 93.24324324324324, 4858.170810810812, 2, 92387, 2156.0, 8513.7, 12516.649999999976, 78104.57999999989, 34.78729605555939, 99.8865617811409, 0.8697558542945074], "isController": false}, {"data": ["get logout-0", 858, 0, 0.0, 7249.280885780892, 32, 86642, 4576.0, 10938.1, 14592.649999999983, 76424.34999999983, 5.305663084210396, 1.2435147853618116, 0.6321200158922542], "isController": false}, {"data": ["get register", 5550, 4765, 85.85585585585585, 3080.48702702703, 1, 89613, 1710.0, 8050.600000000024, 10531.649999999994, 19133.98, 34.10012534100125, 96.75988567625771, 0.5840558489395168], "isController": false}, {"data": ["get logout-1", 858, 322, 37.52913752913753, 9379.910256410254, 2, 78072, 8017.0, 15285.0, 15457.05, 77960.41, 5.60264329837667, 29.027784976525055, 0.39648659414138515], "isController": false}, {"data": ["post login tfa", 5550, 5159, 92.95495495495496, 4324.805585585585, 0, 92759, 1772.5, 8185.0, 13534.0, 77864.47999999998, 34.562211981566826, 99.62709032296985, 0.8897373485957155], "isController": false}, {"data": ["get auth 2fa-1", 919, 88, 9.57562568008705, 10284.340587595212, 98, 89127, 8832.0, 15466.0, 15748.0, 77996.8, 6.01007128376169, 36.857401310411355, 0.6156348096919757], "isController": false}, {"data": ["get auth 2fa-0", 919, 0, 0.0, 5032.348204570186, 39, 87358, 2916.0, 9489.0, 13519.0, 63673.4, 5.687444301415981, 2.0363223424039507, 0.6887139583745915], "isController": false}, {"data": ["get activate_tfa", 5550, 5195, 93.6036036036036, 3421.8403603603624, 1, 92922, 1314.0, 7221.000000000011, 13388.9, 28591.879999999997, 34.21089940762749, 98.09249434826695, 0.6547216820050669], "isController": false}, {"data": ["get logout", 5550, 5014, 90.34234234234235, 4053.96072072072, 0, 93391, 1298.0, 12398.400000000101, 18807.45, 23909.67999999995, 34.182454238624324, 102.86641579645118, 1.0035562455347244], "isController": false}, {"data": ["post login tfa-0", 483, 0, 0.0, 12833.815734989654, 7, 87360, 4709.0, 44195.8, 79649.8, 85789.68, 3.0598281934977067, 1.0954807549159973, 0.6245157152744343], "isController": false}, {"data": ["get captcha", 5550, 4641, 83.62162162162163, 2464.7556756756753, 1, 86701, 1471.5, 5882.700000000002, 8327.45, 15912.929999999944, 34.03446372723371, 123.6495267082388, 0.6695684272858282], "isController": false}, {"data": ["post register", 5550, 5093, 91.76576576576576, 7565.997297297309, 2, 134292, 3287.5, 8777.900000000001, 12777.45, 121097.43, 35.70417642366383, 85.39772814084172, 0.8527048426603794], "isController": false}, {"data": ["get login tfa", 5550, 4851, 87.4054054054054, 3145.012252252263, 1, 86080, 1506.0, 7868.0, 9845.0, 33015.0, 34.11060440303369, 105.98704128343455, 1.0253468103511856], "isController": false}, {"data": ["post login tfa-1", 483, 92, 19.047619047619047, 10009.519668737063, 19, 78441, 5915.0, 17158.4, 35148.59999999999, 77083.48, 3.2839494421365387, 19.080586049843962, 0.30115086960069076], "isController": false}, {"data": ["post auth tfa-0", 474, 0, 0.0, 14248.791139240497, 6, 86687, 2773.5, 73785.5, 79721.5, 85808.25, 3.110685269527097, 1.1134291654635184, 0.6318579453726917], "isController": false}, {"data": ["post auth tfa-1", 474, 99, 20.88607594936709, 9704.447257383972, 4, 89257, 5072.5, 31858.5, 35195.25, 77080.5, 3.397191941344686, 19.525825702641786, 0.30446056139671895], "isController": false}, {"data": ["get login", 5550, 4917, 88.5945945945946, 1836.473153153152, 1, 88830, 832.0, 3576.9000000000005, 5365.0, 26716.42999999989, 34.27766763632321, 103.27609387448814, 0.4619632244631376], "isController": false}, {"data": ["get home-1", 874, 44, 5.034324942791762, 6801.735697940502, 195, 78070, 5620.0, 9954.0, 12594.0, 13500.0, 5.615486921826511, 35.305550664269056, 0.6041045579249684], "isController": false}, {"data": ["get home-0", 874, 0, 0.0, 7924.216247139597, 147, 84836, 3447.0, 16046.5, 24229.0, 73243.5, 5.398194013810483, 1.9330154341099155, 0.632600860993416], "isController": false}, {"data": ["get auth 2fa", 5550, 4719, 85.02702702702703, 3958.6652252252234, 1, 93054, 1346.0, 11004.900000000001, 17872.0, 22698.12999999964, 34.08588414484351, 109.71092876741143, 1.2616191409128874], "isController": false}, {"data": ["post verify captcha", 5550, 5104, 91.96396396396396, 4295.590810810808, 1, 86571, 2640.5, 8444.600000000002, 10676.699999999999, 60783.49, 35.167536878390024, 84.24008096256082, 0.5685269950448624], "isController": false}, {"data": ["get login tfa-1", 718, 19, 2.6462395543175488, 8242.576601671304, 232, 77973, 5704.5, 10411.0, 10802.05, 71257.0, 4.4159071060432735, 28.122866618694417, 0.48700194195357766], "isController": false}, {"data": ["get home", 5550, 4720, 85.04504504504504, 3870.868468468472, 1, 92535, 1628.0, 11570.700000000012, 12679.299999999997, 30093.489999999998, 34.02465714793676, 109.26019551916723, 1.2043215146183415], "isController": false}, {"data": ["get /", 5550, 5102, 91.92792792792793, 3823.5587387387427, 1, 91332, 1513.0, 7382.0, 10740.149999999998, 77929.93, 34.34788528425196, 99.03451087334913, 0.3140820140857274], "isController": false}, {"data": ["get login tfa-0", 718, 0, 0.0, 5634.9345403899715, 110, 84159, 2225.5, 19442.7, 24236.099999999995, 26130.43, 4.422298733054528, 1.5832126837748446, 0.5398313883123202], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 6, 0.009189487226612754, 0.007329766180458844], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 1331, 2.0385345831035964, 1.62598646436512], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 63955, 97.9522759296698, 78.12919934520755], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 81858, 65292, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 63955, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 1331, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 6, "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": ["get activate_tfa-1", 528, 173, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 108, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 65, "", "", "", "", "", ""], "isController": false}, {"data": ["post auth tfa", 5550, 5175, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 5109, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 66, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["get register", 5550, 4765, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 4730, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 35, "", "", "", "", "", ""], "isController": false}, {"data": ["get logout-1", 858, 322, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 248, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 74, "", "", "", "", "", ""], "isController": false}, {"data": ["post login tfa", 5550, 5159, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 5094, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 65, "", "", "", "", "", ""], "isController": false}, {"data": ["get auth 2fa-1", 919, 88, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 61, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 27, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["get activate_tfa", 5550, 5195, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 5121, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 74, "", "", "", "", "", ""], "isController": false}, {"data": ["get logout", 5550, 5014, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 4754, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 260, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["get captcha", 5550, 4641, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 4612, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 29, "", "", "", "", "", ""], "isController": false}, {"data": ["post register", 5550, 5093, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 5053, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 34, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 6, "", "", "", ""], "isController": false}, {"data": ["get login tfa", 5550, 4851, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 4798, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 53, "", "", "", "", "", ""], "isController": false}, {"data": ["post login tfa-1", 483, 92, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 49, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 43, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["post auth tfa-1", 474, 99, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 55, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 44, "", "", "", "", "", ""], "isController": false}, {"data": ["get login", 5550, 4917, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 4917, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["get home-1", 874, 44, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 25, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 19, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["get auth 2fa", 5550, 4719, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 4581, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 138, "", "", "", "", "", ""], "isController": false}, {"data": ["post verify captcha", 5550, 5104, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 5097, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 7, "", "", "", "", "", ""], "isController": false}, {"data": ["get login tfa-1", 718, 19, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 14, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 5, "", "", "", "", "", ""], "isController": false}, {"data": ["get home", 5550, 4720, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 4678, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 42, "", "", "", "", "", ""], "isController": false}, {"data": ["get /", 5550, 5102, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8000 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 5085, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 17, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
