//for tahun kabisat
for (let t = 1600; t <= 2025; t++){
	if (t % 400 == 0) {
	console.log (t, "Tahun kabisat")
	}else if (t % 100 == 0) {
	console.log (t, "bukan tahun kabisat")
	}else if (t % 4 == 0) {
	console.log (t, "Tahun Kabisar" )
	}else {console.log (t, "bukan tahun kabisat")}
}


//while tahun kabisat //
//let w = 1600
//while (w <= 2025){
//	if (w % 400 == 0 ){
//	console.log (w, "KABISAT")
//	} else if (w % 100 == 0){
//		console.log (`${w} Bukan tahun kabisat`)
//	} else if (w % 4 == 0){
//		console.log (w, "KABISAT")
//	} else {
//		console.log(`${w} Bukan tahun kabisat`)
//	}
//	w++;
//}

// do-while tahun habitat
//let t = 1600
//do {
//	if (t % 400 == 0 ){
//	console.log (t , "Tahun Kabisat")
//	} else if (t % 100 == 0 ){
//	console.log (t , "Bukan Tahun kabisat")
//	} else if (t % 4 == 0 ){
//	console.log (t , "Tahun Kabisat")
//	} else {
//	console.log (t , "Bukan tahun Kabisat" )
//	}
//	t++
//} while(t <= 2025)