ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32750").setExtent([450063.979109, 9049676.884928, 465804.726100, 9061327.179300]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1 = new ol.format.GeoJSON();
var features_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1 = format_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1.readFeatures(json_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32750'});
var jsonSource_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1.addFeatures(features_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1);
var lyr_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1, 
                style: style_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1,
                popuplayertitle: 'PETA JUMLAH DAN PERSEBARAN PENDUDUK KECAMATAN PRINGGABAYA',
                interactive: true,
    title: 'PETA JUMLAH DAN PERSEBARAN PENDUDUK KECAMATAN PRINGGABAYA<br />\
    <img src="styles/legend/PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1_0.png" /> Rendah<br />\
    <img src="styles/legend/PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1_1.png" /> Sedang<br />\
    <img src="styles/legend/PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1_2.png" /> Tinggi<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1];
lyr_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Desa', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Join_Laki-': 'Laki-laki', 'Join_Perem': 'Perempuan', 'Join_Jumla': 'Jumlah Penduduk', 'Join_Ket': 'Keterangan', 'Luas sq.Km': 'Luas sq.Km', });
lyr_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'KDBBPS': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDPBPS': 'Hidden', 'KDPKAB': 'Hidden', 'KDPPUM': 'Hidden', 'LUASWH': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'Hidden', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'WIADKC': 'Hidden', 'WIADKK': 'Hidden', 'WIADPR': 'Hidden', 'WIADKD': 'Hidden', 'UUPP': 'Hidden', 'luas': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', 'Join_Laki-': 'TextEdit', 'Join_Perem': 'TextEdit', 'Join_Jumla': 'TextEdit', 'Join_Ket': 'TextEdit', 'Luas sq.Km': 'TextEdit', });
lyr_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'Join_Laki-': 'inline label - always visible', 'Join_Perem': 'inline label - always visible', 'Join_Jumla': 'inline label - always visible', 'Join_Ket': 'inline label - always visible', 'Luas sq.Km': 'inline label - always visible', });
lyr_PETAJUMLAHDANPERSEBARANPENDUDUKKECAMATANPRINGGABAYA_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});