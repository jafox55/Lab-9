document.getElementById("calculate").addEventListener("click", function () {
	const sub1 = parseInt(document.getElementById("sub1").value);
	const sub2 = parseInt(document.getElementById("sub2").value);
	const sub3 = parseInt(document.getElementById("sub3").value);

	const average = (sub1 + sub2 + sub3) / 3;
	let letterGrade = "F";

	if (average >= 90) {
		letterGrade = "A";
	} else if (average >= 80) {
		letterGrade = "B";
	} else if (average >= 70) {
		letterGrade = "C";
	} else if (average >= 60) {
		letterGrade = "D";
	}

	document.getElementById("average").innerHTML = `Average: ${average}`;
	document.getElementById("grade").innerHTML = `Grade: ${letterGrade}`;
});
