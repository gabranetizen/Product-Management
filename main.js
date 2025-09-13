let title = document.getElementById('title')
let price = document.getElementById('price')
let tax = document.getElementById('tax')
let shipping = document.getElementById('shipping')
let title2 = document.getElementById('title2')
let prod = document.getElementById('prod')
let submit = document.getElementById('submit')
let total = document.getElementById('total')
let mood = 'create';          //عشان لامن نعمل تعديل للمنتج يغير لي الرز الا تعديلمنتج
let tmp; //////////////////////متغير مساعد لزرار التعديل


// ربط الكونسول
// console.log(title,price,tax,shipping,title2,prod,submit);

function getTotal() {
    if (price.value != '') {
        let result = +price.value + +tax.value - +shipping.value;
        total.innerHTML = result;
        total.style.background = '#050'
    } else {
        total.innerHTML = '';
        total.style.background = '#9e0101'
    }
}

// الانشاء او الجدول كل البيانات تتحفظ فيهو

let datapro;
if (localStorage.product != null) {
    datapro = JSON.parse(localStorage.product)
} else {
    datapro = [];
}

submit.onclick = function () {
    let newpro = {
        title: title.value,
        price: price.value,
        tax: tax.value,
        shipping: shipping.value,
        total: total.innerHTML,
        title2: title2.value,
        prod: prod.value,
    }
    if (title.value != '' && price.value != '' && prod.value != '' && newpro.title2 < 101) {
        if (mood == 'create') {
            if (newpro.title2 > 1) {
                for (let i = 0; i < newpro.title2; i++) {
                    datapro.push(newpro);
                }
            } else {
                datapro.push(newpro);

            }
            clearData() //يفضي البيانات الفي خانات الinput 
            /////////////////////////////////////////////////////
            ////////////////////////////////////////////////////
        } else {
            datapro[tmp] = newpro;
            mood = 'create';
            submit.innerHTML = 'اضافه منتج';
            title2.stylt.display = 'block';
        }
    }



    //حفظ البيانات
    localStorage.setItem('product', JSON.stringify(datapro))

    showData()    //لعرض البيانات في الجدول
}

// حذف البيانات

function clearData() {
    title.value = '';
    price.value = '';
    tax.value = '';
    shipping.value = '';
    total.innerHTML = '';
    title2.value = '';
    prod.value = '';
}

// الناتج في الجدول
function showData() {
    let table = '';
    for (let i = 0; i < datapro.length; i++) {
        //الحاجات دي تجي من الhtml
        table += ` <tr>
            <td>${i + 1}</td>
            <td>${datapro[i].title}</td>           
            <td>${datapro[i].price}</td>
            <td>${datapro[i].tax}</td>
            <td>${datapro[i].shipping}</td>
            <td>${datapro[i].prod}</td>
            <td> <button onclick="updateData(${i})" id="up">تعديل</button></td>
            <td> <button onclick="deleteData(${i})" id="del">حذف</button></td>
        </tr>`

        getTotal()



    }
    document.getElementById('tbody').innerHTML = table;
    let btnDelete = document.getElementById('deleteall')
    if (datapro.length > 0) {
        //زرار حذف الكل
        btnDelete.innerHTML = `
        <button onclick="deleteAll()">حذف الكل (${datapro.length})</button>
        `
    } else {
        btnDelete.innerHTML = '';
    }
}
showData()


// حذف عنصر 


function deleteData(i) {
    datapro.splice(i, 1);
    localStorage.product = JSON.stringify(datapro);
    showData()    //يحدث البيانات بعد الحذف
}

// حذف كل المنتجات
function deleteAll() {
    localStorage.clear()
    datapro.splice(0)
    showData()
}

// التعديل علي المنتج

function updateData(i) {
    title.value = datapro[i].title;
    price.value = datapro[i].price;
    tax.value = datapro[i].tax;
    shipping.value = datapro[i].shipping;
    prod.value = datapro[i].prod;
    getTotal()      //
    title2.style.display = 'none';
    submit.innerHTML = 'تعديل المنتج';
    mood = 'update'; //ده البغير الزر من اضافه منتج لي تعديل منتج
    tmp = i; //////////////المتغير بتاع عز التعديل 
    scroll({
        top: 0,
        behavior: 'smooth'
    })
}

// البحث //////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
let searchMood = 'title';

function getSearchMood(id) {
    let search = document.getElementById('search');
    if (id == 'searchname') {

        searchMood = 'title';
        search.placeholder = 'بحث عن طريق اسم المنتج';
    } else {

        searchMood = 'gen';
        search.placeholder = 'بحث عن طريق نوع المنتج';
    }

    search.focus();
    search.value = '';
    showData()

}
//////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////
function searchData(value) {
    let table = '';
    if (searchMood == 'title') {
        for (let i = 0; i < datapro.length; i++) {
            if (datapro[i].title.includes(value)) {
                table += ` <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>           
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].tax}</td>
                    <td>${datapro[i].shipping}</td>
                    <td>${datapro[i].prod}</td>
                    <td> <button onclick="updateData(${i})" id="up">تعديل</button></td>
                    <td> <button onclick="deleteData(${i})" id="del">حذف</button></td>
                </tr>`

            }
        }
    } else {
        //////////////////////////////////////////////////////////////////////////////////
        //////////////////////////////////////////////////////////////////////////////////
        for (let i = 0; i < datapro.length; i++) {
            if (datapro[i].gen.includes(value)) {
                table += ` <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>           
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].tax}</td>
                    <td>${datapro[i].shipping}</td>
                    <td>${datapro[i].prod}</td>
                    <td> <button onclick="updateData(${i})" id="up">تعديل</button></td>
                    <td> <button onclick="deleteData(${i})" id="del">حذف</button></td>
                </tr>`

            }
        }

    }
    document.getElementById('tbody').innerHTML = table;
}
///////////////////////////////////////////////
///////////////////////////////////////////////
///عشان البيات ما تكون فاضيه


