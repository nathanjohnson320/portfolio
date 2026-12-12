const __selmScope = {};
(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}

console.warn('Compiled in DEV mode. Use `selm make --optimize` for better performance and smaller assets.');


var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// INSPECT

var _Debug_inspect_UNUSED = F2(function(tag, value)
{
	return value;
});

var _Debug_inspect = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString_UNUSED(value)
{
	return '<internals>';
}

function _Debug_toString(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $selm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $selm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $selm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash_UNUSED(identifier)
{
	throw new Error('Internal kernel error ' + identifier + '. This is a compiler bug — please report it.');
}


function _Debug_crash(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Selm.Main.init({\n        node: document.getElementById("app")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? Try looking at this program with `selm serve` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Selm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same". Compare a serializable value instead (for example a record of fields), or use a custom equality helper for the type.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Selm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Internal virtual-dom bug. This is a compiler bug — please report it.');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');

		case 12:
			throw new Error('Cannot perform remainder 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.start.line === region.end.line)
	{
		return 'on line ' + region.start.line;
	}
	return 'on lines ' + region.start.line + ' through ' + region.end.line;
}



// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $selm$core$Set$toList(x);
		y = $selm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $selm$core$Dict$toList(x);
		y = $selm$core$Dict$toList(y);
	}
	//*/

	/**_UNUSED/
	if (x.$ < 0)
	{
		x = $selm$core$Dict$toList(x);
		y = $selm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**_UNUSED/
	if (typeof x.$ === 'undefined')
	//*/
	/**/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $selm$core$Basics$LT : n ? $selm$core$Basics$GT : $selm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0_UNUSED = 0;
var _Utils_Tuple0 = { $: '#0' };

function _Utils_Tuple2_UNUSED(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3_UNUSED(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr_UNUSED(c) { return c; }
function _Utils_chr(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil_UNUSED = { $: 0 };
var _List_Nil = { $: '[]' };

function _List_Cons_UNUSED(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $selm$core$Basics$EQ ? 0 : ord === $selm$core$Basics$LT ? -1 : 1;
	}));
});



var _Fetch_handle = function (fn) {
	return fn;
};


var _Fetch_requestRecord = function (req, bodyText) {
	var url = String(req.url);
	var path = '/';
	try {
		path = new URL(url).pathname;
	} catch (e) {
		path = url;
	}
	var headers =
		req && req.headers
			? req.headers
			: typeof Headers === 'function'
				? new Headers()
				: null;
	return {
		method: String(req.method || 'GET'),
		url: url,
		path: path,
		bodyText: bodyText == null ? '' : String(bodyText),
		headers: headers
	};
};


/** Sync conversion with an empty body (socket connect, etc.). */
var _Fetch_fromWebRequest = function (req) {
	return _Fetch_requestRecord(req, '');
};


/** Await `request.text()` then build the Selm request record. */
var _Fetch_fromWebRequestAsync = function (req) {
	var read =
		req && typeof req.text === 'function'
			? Promise.resolve(req.text())
			: Promise.resolve('');
	return read.then(
		function (body) {
			return _Fetch_requestRecord(req, body);
		},
		function () {
			return _Fetch_requestRecord(req, '');
		}
	);
};


var _Fetch_method = function (req) {
	return req.method;
};


var _Fetch_url = function (req) {
	return req.url;
};


var _Fetch_path = function (req) {
	return req.path;
};


var _Fetch_bodyText = function (req) {
	return req && req.bodyText != null ? String(req.bodyText) : '';
};


var _Fetch_requestHeader = F2(function (req, name) {
	if (!req || !req.headers || typeof req.headers.get !== 'function') {
		return $selm$core$Maybe$Nothing;
	}
	var value = req.headers.get(String(name));
	if (value == null) {
		return $selm$core$Maybe$Nothing;
	}
	return $selm$core$Maybe$Just(String(value));
});


var _Fetch_response = F3(function (status, headers, body) {
	var webHeaders = new Headers();
	var pairs = _List_toArray(headers);
	for (var i = 0; i < pairs.length; i++) {
		var pair = pairs[i];
		webHeaders.append(pair.a, pair.b);
	}
	return new Response(body, { status: status, headers: webHeaders });
});


var _Fetch_run = F2(function (handler, webRequest) {
	return _Fetch_fromWebRequestAsync(webRequest).then(function (request) {
		return handler(request);
	});
});



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a)
{
	return b === 0
		? _Debug_crash(12)
		: a % b;
});

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $selm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $selm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $selm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $selm$core$Maybe$Nothing
		: $selm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $selm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $selm$core$Maybe$Just(n) : $selm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**/
function _Json_errorToString(error)
{
	return $selm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $selm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $selm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $selm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $selm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $selm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $selm$core$Result$Ok(value)
		: (value instanceof String)
			? $selm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $selm$core$Result$Err(A2($selm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $selm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($selm$core$Result$isOk(result)) ? result : $selm$core$Result$Err(A2($selm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($selm$core$Result$isOk(result)) ? result : $selm$core$Result$Err(A2($selm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (value.hasOwnProperty(key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$selm$core$Result$isOk(result))
					{
						return $selm$core$Result$Err(A2($selm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $selm$core$Result$Ok($selm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$selm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $selm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$selm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($selm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $selm$core$Result$Err($selm$json$Json$Decode$OneOf($selm$core$List$reverse(errors)));

		case 1:
			return $selm$core$Result$Err(A2($selm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $selm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$selm$core$Result$isOk(result))
		{
			return $selm$core$Result$Err(A2($selm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $selm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($selm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $selm$core$Result$Err(A2($selm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap(value) { return { $: 0, a: value }; }
function _Json_unwrap(value) { return value.a; }

function _Json_wrap_UNUSED(value) { return value; }
function _Json_unwrap_UNUSED(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	object[key] = _Json_unwrap(value);
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



var _Server_STORAGE_KEY = 'selm/server/model';
var _Server_CHILD_KEY = 'selm/server/child';
var _Server_OBJECT_KEY = 'selm/server/object';
var _Server_SCHEMA_VERSION = 1;
var _Server_MAILBOX_VERSION = 1;
var _Server_MAILBOX_PATH = '/selm/internal/mailbox';
var _Server_MAILBOX_TOKEN_HEADER = 'x-selm-mailbox-token';
var _Server_current = null;

/** Per-deployment secret from Worker env `SELM_MAILBOX_TOKEN` (fetch-mailbox only). */
function _Server_mailboxTokenFrom(env) {
	if (!env) {
		return null;
	}
	var token = env.SELM_MAILBOX_TOKEN;
	return typeof token === 'string' && token.length > 0 ? token : null;
}

function _Server_mailboxToken() {
	return _Server_mailboxTokenFrom(_Server_current && _Server_current.env);
}


function _Server_pushAmbient(ambient) {
	ambient.a = _Server_current;
	ambient.pending = ambient.pending || [];
	_Server_current = ambient;
	return ambient.a;
}


function _Server_popAmbient(prev) {
	_Server_current = prev;
}


function _Server_childOnAmbientStack(name) {
	for (var cur = _Server_current; cur; cur = cur.a) {
		if (cur.child === name) {
			return true;
		}
	}
	return false;
}


function _Server_flushPending() {
	var cur = _Server_current;
	if (!cur || !cur.pending || cur.pending.length === 0) {
		return Promise.resolve();
	}
	var jobs = cur.pending;
	cur.pending = [];
	return Promise.all(jobs.map(function (job) {
		return Promise.resolve(job).catch(function () {
			return undefined;
		});
	}));
}


var _Server_defaultConfig = { binding: 'APP', jurisdiction: null, locationHint: null };


var _Server_binding = F2(function (name, config) {
	return {
		binding: name,
		jurisdiction: config && config.jurisdiction != null ? config.jurisdiction : null,
		locationHint: config && config.locationHint != null ? config.locationHint : null
	};
});


var _Server_jurisdiction = F2(function (code, config) {
	return {
		binding: config.binding,
		jurisdiction: String(code || ''),
		locationHint: config.locationHint != null ? config.locationHint : null
	};
});


var _Server_locationHint = F2(function (hint, config) {
	return {
		binding: config.binding,
		jurisdiction: config.jurisdiction != null ? config.jurisdiction : null,
		locationHint: String(hint || '')
	};
});


var _Server_supervisorNew = function (strategy) {
	var tag = strategy.$ || 'OneForOne';
	return { $: 'Builder', strategy: tag, children: [] };
};


var _Server_supervisorAdd = F2(function (child, builder) {
	return {
		$: 'Builder',
		strategy: builder.strategy,
		children: builder.children.concat([child])
	};
});


var _Server_supervisorSupervised = F2(function (name, builder) {
	return {
		$: 'Supervisor',
		name: String(name || ''),
		strategy: builder.strategy || 'OneForOne',
		children: (builder.children || []).slice()
	};
});


function _Server_validateSupervisorNode(node, path) {
	if (!node) {
		return 'missing node at ' + path;
	}
	if (node.$ === 'Child') {
		if (!node.config || !node.config.name || !node.config.name.a) {
			return 'durable leaf missing name at ' + path;
		}
		return null;
	}
	if (node.$ === 'Supervisor' || node.$ === 'Builder') {
		var kids = node.children || [];
		if (node.$ === 'Supervisor' && !String(node.name || '')) {
			return 'nested supervisor missing name at ' + path;
		}
		for (var i = 0; i < kids.length; i++) {
			var err = _Server_validateSupervisorNode(kids[i], path + '/' + i);
			if (err) {
				return err;
			}
		}
		return null;
	}
	return 'unknown supervisor node at ' + path;
}


var _Server_supervisorStart = function (builder) {
	var err = _Server_validateSupervisorNode(builder, 'root');
	if (err) {
		return { $: 'Err', a: err };
	}
	return { $: 'Ok', a: _Utils_Tuple0 };
};


var _Server_supervisorStartChild = F2(function (nestName, child) {
	if (!_Server_current || !_Server_current.program) {
		return { $: 'Err', a: 'Supervisor.startChild outside of Worker handle' };
	}
	var program = _Server_current.program;
	var root = program.config.supervisor;
	if (!root) {
		return { $: 'Err', a: 'Supervisor.startChild: missing root supervisor' };
	}
	var nest = _Server_findNest(root, String(nestName || ''));
	if (!nest) {
		return { $: 'Err', a: 'Supervisor.startChild: unknown nest ' + nestName };
	}
	var leafName = _Server_childLeafName(child);
	if (!leafName) {
		return { $: 'Err', a: 'Supervisor.startChild: child is not a durable leaf' };
	}
	if (_Server_childByName(program, leafName)) {
		return { $: 'Err', a: 'Supervisor.startChild: child already present: ' + leafName };
	}
	nest.children = (nest.children || []).concat([child]);
	return { $: 'Ok', a: _Utils_Tuple0 };
});


var _Server_newName = function (name) {
	return { $: 'Name', a: name };
};


var _Server_namedSubject = function (name) {
	return {
		$: 'Subject',
		kind: name.a,
		name: name.a,
		instance: null,
		encodeMsg: null,
		decodeReply: null
	};
};


var _Server_noReply = {
	$: 'Subject',
	kind: null,
	name: null,
	instance: null,
	encodeMsg: null,
	decodeReply: null,
	noreply: true
};


function _Server_newReplySubject() {
	return {
		$: 'Subject',
		kind: null,
		name: null,
		instance: null,
		encodeMsg: null,
		decodeReply: null,
		reply: true
	};
}


var _Server_ambientReply = function (_unit) {
	if (_Server_current && _Server_current.replyTo) {
		return _Server_current.replyTo;
	}
	return _Server_noReply;
};


var _Server_application = function (config) {
	return { $: 'Program', config: config, core: null };
};


/** True when a Cmd/Sub bag is empty (`none`, `batch []`, nested empty batches/maps).
 *  Uses the same `$` / `m` / `o` shape as `_Platform_gatherEffects` after JS
 *  field shortening (do not reference `b` here — that name shortens to a
 *  different letter than Platform's `b` → `m` when kernels are linked).
 */
function _Server_bagIsEmpty(bag)
{
	if (!bag) {
		return true;
	}
	switch (bag.$)
	{
		case 1:
			return false;
		case 2:
			for (var list = bag.m; list && list.b; list = list.b)
			{
				if (!_Server_bagIsEmpty(list.a))
				{
					return false;
				}
			}
			return true;
		case 3:
			return _Server_bagIsEmpty(bag.o);
		default:
			return false;
	}
}


function _Server_assertEmptyBag(bag, where)
{
	if (_Server_bagIsEmpty(bag)) {
		return;
	}
	throw _Server_error(
		'Server gate TEA: ' + where + ' returned a non-empty Cmd/Sub; ' +
			'Workers only run Cmd.none / Sub.none until effect managers are wired'
	);
}


function _Server_ensureCore(program) {
	if (!program) {
		throw _Server_error('Server gate TEA: missing program');
	}
	if (program.core) {
		return program.core;
	}
	var cfg = program.config;
	var started = cfg.init(_Utils_Tuple0);
	var model = started.a;
	_Server_assertEmptyBag(started.b, 'init');
	_Server_assertEmptyBag(cfg.subscriptions(model), 'subscriptions');
	program.core = {
		model: model,
		update: cfg.update,
		subscriptions: cfg.subscriptions
	};
	return program.core;
}


var _Server_coreSend = function (msg) {
	if (!_Server_current || !_Server_current.program) {
		throw _Server_error('Server.send outside of Worker handle');
	}
	var core = _Server_ensureCore(_Server_current.program);
	var next = A2(core.update, msg, core.model);
	core.model = next.a;
	_Server_assertEmptyBag(next.b, 'update');
	_Server_assertEmptyBag(core.subscriptions(core.model), 'subscriptions');
	return core.model;
};


var _Server_coreSnapshot = function (_unit) {
	if (!_Server_current || !_Server_current.program) {
		throw _Server_error('Server.snapshot outside of Worker handle');
	}
	var core = _Server_ensureCore(_Server_current.program);
	return core.model;
};


var _Server_durable = function (config) {
	if (!config.restart) {
		config.restart = { $: 'Permanent' };
	}
	var nameStr = config.name.a;
	var child = { $: 'Child', config: config };
	var subject = {
		$: 'Subject',
		kind: nameStr,
		name: nameStr,
		instance: null,
		encodeMsg: config.encodeMsg,
		decodeReply: config.decodeReply
	};
	return { subject: subject, child: child };
};


var _Server_withRestart = F2(function (restart, worker) {
	var child = worker.child;
	var config = child && child.config ? child.config : null;
	if (config) {
		config.restart = restart;
	}
	return worker;
});


var _Server_withFetch = F2(function (onFetch, worker) {
	var child = worker.child;
	var config = child && child.config ? child.config : null;
	if (config) {
		config.onFetch = onFetch;
	}
	return worker;
});


function _Server_childRestartTag(childConfig) {
	var restart = childConfig && childConfig.restart;
	return (restart && restart.$) || 'Permanent';
}


function _Server_childRestartsOnPeer(childConfig) {
	return _Server_childRestartTag(childConfig) !== 'Temporary';
}


var _Server_instance = F2(function (worker, id) {
	var base = worker.subject;
	var kind = base.kind || base.name;
	return {
		$: 'Subject',
		kind: kind,
		name: kind,
		instance: id,
		encodeMsg: base.encodeMsg,
		decodeReply: base.decodeReply
	};
});


function _Server_subjectKind(subject) {
	return subject.kind || subject.name;
}


function _Server_subjectObjectId(subject) {
	var kind = _Server_subjectKind(subject);
	if (subject.instance != null && subject.instance !== '') {
		return kind + ':' + subject.instance;
	}
	return kind;
}


function _Server_childLeafName(node) {
	if (!node) {
		return null;
	}
	if (node.$ === 'Child' && node.config && node.config.name) {
		return node.config.name.a;
	}
	return null;
}


function _Server_walkLeaves(node, visit) {
	if (!node) {
		return;
	}
	if (node.$ === 'Child') {
		var name = _Server_childLeafName(node);
		if (name) {
			visit(name, node);
		}
		return;
	}
	if (node.$ === 'Supervisor' || node.$ === 'Builder') {
		var kids = node.children || [];
		for (var i = 0; i < kids.length; i++) {
			_Server_walkLeaves(kids[i], visit);
		}
	}
}


function _Server_findNest(node, nestName) {
	if (!node) {
		return null;
	}
	var want = String(nestName || '');
	if ((node.$ === 'Builder' || node.$ === 'Supervisor') && String(node.name || '') === want) {
		return node;
	}
	if (node.$ === 'Builder' && want === '' && node.name == null) {
		return node;
	}
	if (node.$ === 'Supervisor' || node.$ === 'Builder') {
		var kids = node.children || [];
		for (var i = 0; i < kids.length; i++) {
			var found = _Server_findNest(kids[i], want);
			if (found) {
				return found;
			}
		}
	}
	return null;
}


function _Server_findLeafParent(node, leafName, parent) {
	if (!node) {
		return null;
	}
	if (node.$ === 'Child') {
		return _Server_childLeafName(node) === leafName ? parent : null;
	}
	if (node.$ === 'Supervisor' || node.$ === 'Builder') {
		var kids = node.children || [];
		for (var i = 0; i < kids.length; i++) {
			var hit = _Server_findLeafParent(kids[i], leafName, node);
			if (hit) {
				return hit;
			}
		}
	}
	return null;
}


function _Server_siblingRestartNames(parent, failedName) {
	var strategy = (parent && parent.strategy) || 'OneForOne';
	var kids = (parent && parent.children) || [];
	var entries = [];
	for (var i = 0; i < kids.length; i++) {
		var child = kids[i];
		if (child && child.$ === 'Supervisor') {
			entries.push({ kind: 'nest', name: child.name, node: child });
		} else {
			var leaf = _Server_childLeafName(child);
			if (leaf) {
				entries.push({ kind: 'leaf', name: leaf, node: child });
			}
		}
	}
	var failedIdx = -1;
	for (var j = 0; j < entries.length; j++) {
		if (entries[j].kind === 'leaf' && entries[j].name === failedName) {
			failedIdx = j;
			break;
		}
	}
	if (failedIdx < 0) {
		return [failedName];
	}
	var selected = [];
	if (strategy === 'OneForAll') {
		selected = entries;
	} else if (strategy === 'RestForOne') {
		selected = entries.slice(failedIdx);
	} else {
		selected = [entries[failedIdx]];
	}
	var names = [];
	for (var k = 0; k < selected.length; k++) {
		var entry = selected[k];
		if (entry.kind === 'leaf') {
			names.push(entry.name);
		} else {
			_Server_walkLeaves(entry.node, function (n) {
				names.push(n);
			});
		}
	}
	return names;
}


function _Server_childByName(program, name) {
	var found = null;
	_Server_walkLeaves(program.config.supervisor, function (leafName, node) {
		if (!found && leafName === name) {
			found = node.config;
		}
	});
	return found;
}


function _Server_childNames(program) {
	var names = [];
	_Server_walkLeaves(program.config.supervisor, function (leafName) {
		names.push(leafName);
	});
	return names;
}


function _Server_bindingName(program) {
	return program.config.config.binding;
}


function _Server_configJurisdiction(program) {
	var cfg = program && program.config && program.config.config;
	var code = cfg && cfg.jurisdiction;
	return code ? String(code) : null;
}


function _Server_configLocationHint(program) {
	var cfg = program && program.config && program.config.config;
	var hint = cfg && cfg.locationHint;
	return hint ? String(hint) : null;
}


function _Server_error(message) {
	return new Error(message);
}


function _Server_log(event, fields) {
	var payload = { selm: 'server', event: event };
	if (fields) {
		for (var key in fields) {
			if (Object.prototype.hasOwnProperty.call(fields, key) && fields[key] !== undefined) {
				payload[key] = fields[key];
			}
		}
	}
	console.log(JSON.stringify(payload));
}


function _Server_responseError(status, message) {
	return new Response(message, {
		status: status,
		headers: { 'content-type': 'text/plain;charset=utf-8' }
	});
}


/** Parse stored blob into { v, modelJson } or throw. */
function _Server_parseStored(raw) {
	if (raw === undefined || raw === null || raw === '') {
		return null;
	}
	var text = typeof raw === 'string' ? raw : JSON.stringify(raw);
	var parsed;
	try {
		parsed = JSON.parse(text);
	} catch (e) {
		throw _Server_error('durable storage is not valid JSON');
	}
	if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && Object.prototype.hasOwnProperty.call(parsed, 'v') && Object.prototype.hasOwnProperty.call(parsed, 'model')) {
		if (typeof parsed.v !== 'number') {
			throw _Server_error('durable storage schema version is not a number');
		}
		return {
			v: parsed.v,
			modelJson: typeof parsed.model === 'string' ? parsed.model : JSON.stringify(parsed.model)
		};
	}
	// Pre-envelope storage wrote the bare model JSON.
	return { v: _Server_SCHEMA_VERSION, modelJson: text };
}


function _Server_decodeModel(childConfig, modelJson) {
	var decoded = A2($selm$json$Json$Decode$decodeString, childConfig.decodeModel, modelJson);
	if (decoded.$ !== 'Ok') {
		throw _Server_error('durable model decode failed');
	}
	return decoded.a;
}


function _Server_migrateModel(childConfig, fromVersion, modelJson) {
	var migrate = childConfig.migrate;
	if (typeof migrate !== 'function') {
		throw _Server_error(
			'durable storage schema version ' + String(fromVersion) +
				' is unsupported (want ' + _Server_SCHEMA_VERSION + ')'
		);
	}
	var value;
	try {
		value = _Json_wrap(JSON.parse(modelJson));
	} catch (_e) {
		throw _Server_error('durable storage migrate failed: model is not valid JSON');
	}
	var migrated = A2(migrate, fromVersion, value);
	if (migrated.$ !== 'Ok') {
		var reason = migrated.a ? String(migrated.a) : 'migrate rejected';
		throw _Server_error('durable storage migrate failed: ' + reason);
	}
	return migrated.a;
}


function _Server_loadModel(storage, childConfig) {
	return Promise.resolve(storage.get(_Server_STORAGE_KEY)).then(function (raw) {
		var stored = _Server_parseStored(raw);
		if (stored === null) {
			return childConfig.init(_Utils_Tuple0);
		}
		if (stored.v === _Server_SCHEMA_VERSION) {
			return _Server_decodeModel(childConfig, stored.modelJson);
		}
		return _Server_migrateModel(childConfig, stored.v, stored.modelJson);
	});
}


function _Server_saveModel(storage, childConfig, model) {
	var modelJson = A2($selm$json$Json$Encode$encode, 0, childConfig.encodeModel(model));
	var envelope = JSON.stringify({
		v: _Server_SCHEMA_VERSION,
		model: JSON.parse(modelJson)
	});
	return Promise.resolve(storage.put(_Server_STORAGE_KEY, envelope));
}


function _Server_clearAlarm(storage) {
	if (storage && typeof storage.deleteAlarm === 'function') {
		return Promise.resolve(storage.deleteAlarm());
	}
	return Promise.resolve();
}


function _Server_clearModel(storage) {
	var clear;
	if (typeof storage.delete === 'function') {
		clear = Promise.resolve(storage.delete(_Server_STORAGE_KEY));
	} else {
		clear = Promise.resolve(storage.put(_Server_STORAGE_KEY, ''));
	}
	return clear.then(function () {
		return _Server_clearAlarm(storage);
	});
}


function _Server_rememberChild(storage, kind, objectId) {
	return Promise.resolve(storage.put(_Server_CHILD_KEY, kind)).then(function () {
		return storage.put(_Server_OBJECT_KEY, objectId || kind);
	});
}


function _Server_listToArray(list) {
	var out = [];
	for (var xs = list; xs && xs.$ === '::'; xs = xs.b) {
		out.push(xs.a);
	}
	return out;
}


function _Server_outcomeParts(outcome, fallbackModel) {
	if (outcome.$ === 'Crash') {
		return { crash: true, model: fallbackModel, reply: null, effects: [] };
	}
	if (outcome.$ === 'Ask') {
		return { ask: true, subject: outcome.a, msg: outcome.b, cont: outcome.c, model: fallbackModel };
	}
	if (outcome.$ === 'Await') {
		return { await: true, run: outcome.a, cont: outcome.b, model: fallbackModel };
	}
	if (outcome.$ === 'WithEffects') {
		var replyFx = outcome.b;
		return {
			crash: false,
			model: outcome.a,
			reply: (replyFx.$ === 'Just') ? replyFx.a : null,
			effects: _Server_listToArray(outcome.c)
		};
	}
	var reply = outcome.b;
	return {
		crash: false,
		model: outcome.a,
		reply: (reply.$ === 'Just') ? reply.a : null,
		effects: []
	};
}


function _Server_resolveOutcome(outcome, fallbackModel) {
	var parts = _Server_outcomeParts(outcome, fallbackModel);
	if (parts.await) {
		return Promise.resolve()
			.then(function () {
				return parts.run();
			})
			.then(function (value) {
				return _Server_resolveOutcome(parts.cont(value), parts.model);
			});
	}
	if (!parts.ask) {
		return Promise.resolve(parts);
	}
	var askMsg = typeof parts.msg === 'function'
		? parts.msg(_Server_newReplySubject())
		: parts.msg;
	return _Server_invoke(parts.subject, 'call', askMsg).then(function (result) {
		if (!result.ok) {
			return {
				crash: false,
				model: parts.model,
				reply: null,
				effects: [],
				askError: result.error || { $: 'NoReply' }
			};
		}
		return _Server_resolveOutcome(parts.cont(result.reply), parts.model);
	});
}


function _Server_applyEffects(storage, effects) {
	var chain = Promise.resolve();
	for (var i = 0; i < effects.length; i++) {
		(function (fx) {
			chain = chain.then(function () {
				if (fx.$ === 'SetAlarmIn') {
					if (typeof storage.setAlarm !== 'function') {
						return Promise.reject(_Server_error('storage.setAlarm is not available'));
					}
					var delay = fx.a | 0;
					if (delay < 0) {
						delay = 0;
					}
					var at = Date.now() + delay;
					return Promise.resolve(storage.setAlarm(at)).then(function () {
						if (_Server_current) {
							_Server_current.alarmAt = at;
						}
					});
				}
				if (fx.$ === 'CancelAlarm') {
					return _Server_clearAlarm(storage).then(function () {
						if (_Server_current) {
							_Server_current.alarmAt = null;
						}
					});
				}
				return undefined;
			});
		})(effects[i]);
	}
	return chain;
}


function _Server_prefetchAlarm(storage) {
	if (!storage || typeof storage.getAlarm !== 'function') {
		if (_Server_current) {
			_Server_current.alarmAt = null;
		}
		return Promise.resolve();
	}
	return Promise.resolve(storage.getAlarm()).then(function (at) {
		if (_Server_current) {
			_Server_current.alarmAt = at === undefined || at === null ? null : Number(at);
		}
	});
}


function _Server_normalizeAlarmInfo(info) {
	if (!info || typeof info !== 'object') {
		return { isRetry: false, retryCount: 0 };
	}
	return {
		isRetry: !!info.isRetry,
		retryCount: info.retryCount | 0
	};
}


var _Server_getAlarm = function (_unit) {
	if (!_Server_current || !_Server_current.ctx) {
		throw _Server_error('Server.getAlarm outside of durable onMessage/onAlarm');
	}
	var at = _Server_current.alarmAt;
	if (at === undefined || at === null) {
		return { $: 'Nothing' };
	}
	return { $: 'Just', a: at };
};


var _Server_alarmInfo = function (_unit) {
	if (!_Server_current || !_Server_current.alarmInfo) {
		return { $: 'Nothing' };
	}
	var info = _Server_current.alarmInfo;
	return {
		$: 'Just',
		a: { isRetry: !!info.isRetry, retryCount: info.retryCount | 0 }
	};
};


function _Server_runMessage(childConfig, msgValue, model) {
	if (_Server_current) {
		_Server_current.replyTo = _Server_newReplySubject();
	}
	var decoded = A2($selm$json$Json$Decode$decodeString, childConfig.decodeMsg, JSON.stringify(msgValue));
	if (decoded.$ !== 'Ok') {
		_Server_log('mailbox_drop', { reason: 'bad_msg' });
		return Promise.resolve({
			crash: false,
			drop: true,
			model: model,
			reply: null,
			effects: []
		});
	}
	return _Server_resolveOutcome(A2(childConfig.onMessage, decoded.a, model), model);
}


function _Server_withStorageTransaction(storage, work) {
	if (storage && typeof storage.transaction === 'function') {
		return storage.transaction(function (txn) {
			return work(txn);
		});
	}
	return work(storage);
}


function _Server_finishStep(self, childConfig, kind, objectId, op, out) {
	var storage = self.ctx.storage;
	if (out.askError) {
		return Promise.resolve(
			_Server_responseError(500, _Server_callErrorToString(out.askError))
		);
	}
	if (out.drop) {
		return Promise.resolve(
			_Server_responseError(400, 'durable mailbox message decode failed')
		);
	}
	if (out.crash) {
		return _Server_clearModel(storage).then(function () {
			return new Response('', {
				status: 503,
				headers: { 'x-selm-crash': '1' }
			});
		});
	}
	return _Server_withStorageTransaction(storage, function (txn) {
		return _Server_rememberChild(txn, kind, objectId).then(function () {
			return _Server_saveModel(txn, childConfig, out.model);
		});
	}).then(function () {
		return _Server_applyEffects(storage, out.effects);
	}).then(function () {
		return _Server_flushPending();
	}).then(function () {
		if (op === 'cast' || op === 'alarm') {
			return new Response(null, { status: 204 });
		}
		if (op === 'http') {
			if (out.reply && typeof out.reply.status === 'number') {
				return out.reply;
			}
			return new Response(null, { status: 204 });
		}
		if (out.reply == null) {
			return new Response(null, { status: 200 });
		}
		var replyJson = A2($selm$json$Json$Encode$encode, 0, childConfig.encodeReply(out.reply));
		return new Response(replyJson, {
			status: 200,
			headers: { 'content-type': 'application/json;charset=utf-8' }
		});
	});
}


function _Server_runHttp(self, childConfig, kind, objectId, request) {
	var storage = self.ctx.storage;
	var started = Date.now();
	var onFetch = childConfig.onFetch;
	var run = function () {
		if (typeof onFetch !== 'function') {
			return Promise.resolve(
				_Server_responseError(404, 'durable onFetch not configured')
			);
		}
		return _Server_prefetchAlarm(storage).then(function () {
			return _Server_loadModel(storage, childConfig).then(function (model) {
				return _Server_resolveOutcome(A2(onFetch, request, model), model).then(function (out) {
					return _Server_finishStep(self, childConfig, kind, objectId, 'http', out).then(function (response) {
						_Server_log('http', {
							child: kind,
							object: objectId,
							op: 'http',
							status: response && response.status,
							crash: !!out.crash,
							ms: Date.now() - started
						});
						return response;
					});
				});
			});
		});
	};
	if (self.ctx && typeof self.ctx.blockConcurrencyWhile === 'function') {
		return self.ctx.blockConcurrencyWhile(run);
	}
	return run();
}


function _Server_runMailbox(self, childConfig, kind, objectId, op, msgValue) {
	var storage = self.ctx.storage;
	var started = Date.now();
	var run = function () {
		return _Server_prefetchAlarm(storage).then(function () {
			return _Server_loadModel(storage, childConfig).then(function (model) {
				return _Server_runMessage(childConfig, msgValue, model).then(function (out) {
					return _Server_finishStep(self, childConfig, kind, objectId, op, out).then(function (response) {
						_Server_log('mailbox', {
							child: kind,
							object: objectId,
							op: op,
							status: response && response.status,
							crash: !!out.crash,
							ms: Date.now() - started
						});
						return response;
					});
				});
			});
		});
	};
	if (self.ctx && typeof self.ctx.blockConcurrencyWhile === 'function') {
		return self.ctx.blockConcurrencyWhile(run);
	}
	return run();
}


function _Server_runAlarm(self, childConfig, kind, objectId) {
	var storage = self.ctx.storage;
	var started = Date.now();
	var run = function () {
		return _Server_prefetchAlarm(storage).then(function () {
			return _Server_loadModel(storage, childConfig).then(function (model) {
				var onAlarm = childConfig.onAlarm;
				var resolved;
				if (typeof onAlarm !== 'function') {
					resolved = Promise.resolve({ crash: false, model: model, reply: null, effects: [] });
				} else {
					resolved = _Server_resolveOutcome(onAlarm(model), model);
				}
				return resolved.then(function (out) {
					return _Server_finishStep(self, childConfig, kind, objectId, 'alarm', out).then(function (response) {
						_Server_log('alarm', {
							child: kind,
							object: objectId,
							op: 'alarm',
							status: response && response.status,
							crash: !!out.crash,
							ms: Date.now() - started
						});
						return response;
					});
				});
			});
		});
	};
	if (self.ctx && typeof self.ctx.blockConcurrencyWhile === 'function') {
		return self.ctx.blockConcurrencyWhile(run);
	}
	return run();
}


function _Server_namespace(program) {
	var env = _Server_current && _Server_current.env;
	if (!env) {
		return null;
	}
	var bindingName = _Server_bindingName(program);
	var ns = env[bindingName];
	if (!ns || typeof ns.idFromName !== 'function') {
		return null;
	}
	var jurisdiction = _Server_configJurisdiction(program);
	if (jurisdiction && typeof ns.jurisdiction === 'function') {
		ns = ns.jurisdiction(jurisdiction);
		if (!ns || typeof ns.idFromName !== 'function') {
			return null;
		}
	}
	return ns;
}


function _Server_parseMailboxBody(raw) {
	var parsed;
	try {
		parsed = JSON.parse(raw || '{}');
	} catch (e) {
		throw _Server_error('durable mailbox body is not valid JSON');
	}
	if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
		throw _Server_error('durable mailbox body is invalid');
	}
	if (Object.prototype.hasOwnProperty.call(parsed, 'v')) {
		if (typeof parsed.v !== 'number' || parsed.v !== _Server_MAILBOX_VERSION) {
			throw _Server_error(
				'durable mailbox version ' + String(parsed.v) +
					' is unsupported (want ' + _Server_MAILBOX_VERSION + ')'
			);
		}
		return parsed.msg;
	}
	// Legacy PoC / early Subject wire: { msg: ... } with no version.
	if (Object.prototype.hasOwnProperty.call(parsed, 'msg')) {
		return parsed.msg;
	}
	return null;
}


function _Server_stubFetch(program, kind, objectId, op, bodyObj) {
	if (!objectId) {
		objectId = kind;
	}
	if (_Server_childOnAmbientStack(objectId)) {
		return Promise.reject(_Server_error(
			're-entrant call/cast into Durable Object "' + objectId + '"'
		));
	}
	var ns = _Server_namespace(program);
	if (!ns) {
		return Promise.reject(_Server_error(
			'Durable binding missing or call/cast outside handle. ' +
				'Add [[durable_objects.bindings]] for the Server.binding name.'
		));
	}
	var id = ns.idFromName(objectId);
	var hint = _Server_configLocationHint(program);
	var stub = hint ? ns.get(id, { locationHint: hint }) : ns.get(id);
	var payload = bodyObj || {};
	if (typeof stub.selmMailbox === 'function') {
		return Promise.resolve(stub.selmMailbox(kind, objectId, op, payload));
	}
	var mailboxToken = _Server_mailboxToken();
	if (!mailboxToken) {
		return Promise.reject(_Server_error(
			'SELM_MAILBOX_TOKEN binding required for fetch-mailbox fallback; prefer selmMailbox RPC'
		));
	}
	var headers = {
		'content-type': 'application/json',
		'x-selm-child': kind,
		'x-selm-object': objectId,
		'x-selm-op': op
	};
	headers[_Server_MAILBOX_TOKEN_HEADER] = mailboxToken;
	return stub.fetch(new Request('https://selm.invalid' + _Server_MAILBOX_PATH, {
		method: 'POST',
		headers: headers,
		body: JSON.stringify(payload)
	}));
}


function _Server_isInternalMailboxFetch(webRequest, env) {
	var expected = _Server_mailboxTokenFrom(env) || _Server_mailboxToken();
	if (!expected) {
		return false;
	}
	var token = webRequest.headers.get(_Server_MAILBOX_TOKEN_HEADER);
	if (token !== expected) {
		return false;
	}
	try {
		return new URL(webRequest.url).pathname === _Server_MAILBOX_PATH;
	} catch (_e) {
		return false;
	}
}


function _Server_restartNames(program, failedName) {
	var root = program.config.supervisor;
	if (!root) {
		return [failedName];
	}
	if (!root.name && root.$ === 'Builder') {
		root.name = '';
	}
	var parent = _Server_findLeafParent(root, failedName, root);
	if (!parent) {
		return [failedName];
	}
	return _Server_siblingRestartNames(parent, failedName);
}


function _Server_applyRestart(program, failedKind) {
	var targets = _Server_restartNames(program, failedKind);
	var jobs = [];
	for (var i = 0; i < targets.length; i++) {
		var kind = targets[i];
		var childConfig = _Server_childByName(program, kind);
		if (kind !== failedKind && !_Server_childRestartsOnPeer(childConfig)) {
			continue;
		}
		jobs.push(_Server_stubFetch(program, kind, kind, 'restart', {}));
	}
	return Promise.all(jobs);
}


function _Server_classifyTransportError(message) {
	var text = message || '';
	if (text.indexOf('Durable binding missing') === 0) {
		return { $: 'BindingMissing' };
	}
	if (text.indexOf('unknown child:') === 0) {
		return { $: 'UnknownChild' };
	}
	if (text.indexOf('timed out') !== -1) {
		return { $: 'Timeout' };
	}
	if (
		text.indexOf('durable model decode failed') !== -1 ||
		text.indexOf('schema version') !== -1 ||
		text.indexOf('migrate failed') !== -1 ||
		text.indexOf('not valid JSON') !== -1
	) {
		return { $: 'StorageCorrupt' };
	}
	if (
		text.indexOf('mailbox version') !== -1 ||
		text.indexOf('mailbox body') !== -1 ||
		text.indexOf('mailbox message decode failed') !== -1
	) {
		return { $: 'BadMailbox' };
	}
	if (text.indexOf('outside of request handle') !== -1) {
		return { $: 'OutsideHandle' };
	}
	if (text.indexOf('re-entrant call/cast') !== -1) {
		return { $: 'Reentrant' };
	}
	return { $: 'Other', a: text || 'durable call failed' };
}


function _Server_callErrorToString(err) {
	switch (err.$) {
		case 'Crashed':
			return 'crashed';
		case 'NoReply':
			return 'no-reply';
		case 'Timeout':
			return 'timed out';
		case 'BindingMissing':
			return 'Durable binding missing';
		case 'UnknownChild':
			return 'unknown child';
		case 'StorageCorrupt':
			return 'durable model decode failed';
		case 'BadMailbox':
			return 'durable mailbox body is invalid';
		case 'OutsideHandle':
			return 'Server.call/cast outside of request handle';
		case 'Reentrant':
			return 're-entrant call/cast into the same Durable Object';
		default:
			return err.a || 'durable call failed';
	}
}


function _Server_withTimeout(ms, promise) {
	var timeoutMs = ms | 0;
	if (!(timeoutMs > 0)) {
		return Promise.reject(_Server_error('durable call timeout must be positive'));
	}
	return new Promise(function (resolve, reject) {
		var settled = false;
		var timer = setTimeout(function () {
			if (!settled) {
				settled = true;
				reject(_Server_error('durable call timed out after ' + timeoutMs + 'ms'));
			}
		}, timeoutMs);
		promise.then(
			function (value) {
				if (!settled) {
					settled = true;
					clearTimeout(timer);
					resolve(value);
				}
			},
			function (err) {
				if (!settled) {
					settled = true;
					clearTimeout(timer);
					reject(err);
				}
			}
		);
	});
}


function _Server_invoke(subject, op, msg) {
	var program = _Server_current && _Server_current.program;
	if (!program) {
		return Promise.resolve({
			ok: false,
			crashed: false,
			reply: null,
			error: { $: 'OutsideHandle' }
		});
	}
	var kind = _Server_subjectKind(subject);
	var objectId = _Server_subjectObjectId(subject);
	var childConfig = _Server_childByName(program, kind);
	if (!childConfig) {
		return Promise.resolve({
			ok: false,
			crashed: false,
			reply: null,
			error: { $: 'UnknownChild' }
		});
	}
	var encodeMsg = subject.encodeMsg || childConfig.encodeMsg;
	var decodeReply = subject.decodeReply || childConfig.decodeReply;
	var msgJson = JSON.parse(A2($selm$json$Json$Encode$encode, 0, encodeMsg(msg)));
	return _Server_stubFetch(program, kind, objectId, op, {
		v: _Server_MAILBOX_VERSION,
		msg: msgJson
	}).then(function (response) {
		if (response.status === 503 && response.headers.get('x-selm-crash') === '1') {
			if (subject.instance != null && subject.instance !== '') {
				_Server_log('restart', {
					child: kind,
					object: objectId,
					op: op,
					strategy: 'instance'
				});
				return { ok: false, crashed: true, reply: null, error: { $: 'Crashed' } };
			}
			return _Server_applyRestart(program, kind).then(function () {
				_Server_log('restart', {
					child: kind,
					object: objectId,
					op: op,
					strategy: program.config.supervisor.strategy || 'OneForOne'
				});
				return { ok: false, crashed: true, reply: null, error: { $: 'Crashed' } };
			});
		}
		if (op === 'cast') {
			if (!response.ok) {
				return response.text().then(function (text) {
					return {
						ok: false,
						crashed: false,
						reply: null,
						error: _Server_classifyTransportError(text || ('durable cast failed: ' + response.status))
					};
				});
			}
			return { ok: true, crashed: false, reply: null, error: null };
		}
		return response.text().then(function (raw) {
			if (!response.ok) {
				return {
					ok: false,
					crashed: false,
					reply: null,
					error: _Server_classifyTransportError(raw || ('durable call failed: ' + response.status))
				};
			}
			if (!raw) {
				return { ok: false, crashed: false, reply: null, error: { $: 'NoReply' } };
			}
			var decoded = A2($selm$json$Json$Decode$decodeString, decodeReply, raw);
			if (decoded.$ !== 'Ok') {
				return { ok: false, crashed: false, reply: null, error: { $: 'NoReply' } };
			}
			return { ok: true, crashed: false, reply: decoded.a, error: null };
		});
	}, function (err) {
		var message = err && err.message ? err.message : String(err);
		return {
			ok: false,
			crashed: false,
			reply: null,
			error: _Server_classifyTransportError(message)
		};
	});
}


function _Server_makeCallMsg(makeMsg) {
	return makeMsg(_Server_newReplySubject());
}


function _Server_tryCallHelp(subject, timeoutMs, makeMsg) {
	var msg = _Server_makeCallMsg(makeMsg);
	return _Server_withTimeout(timeoutMs, _Server_invoke(subject, 'call', msg)).then(
		function (result) {
			if (!result.ok) {
				return { $: 'Err', a: result.error || { $: 'NoReply' } };
			}
			return { $: 'Ok', a: result.reply };
		},
		function (err) {
			var message = err && err.message ? err.message : String(err);
			return { $: 'Err', a: _Server_classifyTransportError(message) };
		}
	);
}


var _Server_call = F3(function (subject, timeoutMs, makeMsg) {
	var msg = _Server_makeCallMsg(makeMsg);
	return _Server_withTimeout(timeoutMs, _Server_invoke(subject, 'call', msg)).then(
		function (result) {
			if (!result.ok) {
				return Promise.reject(
					_Server_error(_Server_callErrorToString(result.error || { $: 'NoReply' }))
				);
			}
			return result.reply;
		},
		function (err) {
			var message = err && err.message ? err.message : String(err);
			return Promise.reject(_Server_error(_Server_callErrorToString(_Server_classifyTransportError(message))));
		}
	);
});


var _Server_tryCall = F3(_Server_tryCallHelp);


var _Server_cast = F2(function (subject, msg) {
	var program = _Server_current && _Server_current.program;
	if (!program) {
		throw _Server_error('Server.cast outside of request handle');
	}
	var pending = _Server_invoke(subject, 'cast', msg).then(function (result) {
		if (!result.ok) {
			return Promise.reject(_Server_error(_Server_callErrorToString(result.error || { $: 'Other', a: 'durable cast failed' })));
		}
		return _Utils_Tuple0;
	});
	if (_Server_current.pending) {
		_Server_current.pending.push(pending);
	}
	var ctx = _Server_current.ctx;
	if (ctx && typeof ctx.waitUntil === 'function') {
		ctx.waitUntil(pending.catch(function (err) {
			console.error('Server.cast failed:', err && err.message ? err.message : err);
		}));
	} else {
		pending.catch(function (err) {
			console.error('Server.cast failed:', err && err.message ? err.message : err);
		});
	}
	return _Utils_Tuple0;
});


var _Server_askMap = F3(function (subject, makeMsg, cont) {
	return { $: 'Ask', a: subject, b: makeMsg, c: cont };
});


function _Server_sqlApi() {
	var ctx = _Server_current && _Server_current.ctx;
	if (!ctx || !ctx.storage || !ctx.storage.sql) {
		throw _Server_error(
			'Database.Sql requires SQLite Durable Object storage (wrangler new_sqlite_classes)'
		);
	}
	return ctx.storage.sql;
}


function _Server_kvApi() {
	var ctx = _Server_current && _Server_current.ctx;
	if (!ctx || !ctx.storage || !ctx.storage.kv) {
		throw _Server_error(
			'Server.Storage requires SQLite Durable Object storage.kv (wrangler new_sqlite_classes)'
		);
	}
	return ctx.storage.kv;
}


function _Server_storageGuardKey(key) {
	var text = String(key);
	if (text.indexOf('selm/') === 0) {
		throw _Server_error('Server.Storage keys under selm/ are reserved');
	}
	return text;
}


var _Server_storageGet = function (key) {
	var kv = _Server_kvApi();
	var name = _Server_storageGuardKey(key);
	var raw = kv.get(name);
	if (raw === undefined || raw === null) {
		return { $: 'Nothing' };
	}
	var text = typeof raw === 'string' ? raw : JSON.stringify(raw);
	try {
		return { $: 'Just', a: _Json_wrap(JSON.parse(text)) };
	} catch (_e) {
		throw _Server_error('Server.Storage.get: value is not valid JSON');
	}
};


var _Server_storagePut = F2(function (key, value) {
	var kv = _Server_kvApi();
	var name = _Server_storageGuardKey(key);
	var json = A2($selm$json$Json$Encode$encode, 0, value);
	kv.put(name, json);
	return _Utils_Tuple0;
});


var _Server_storageDelete = function (key) {
	var kv = _Server_kvApi();
	var name = _Server_storageGuardKey(key);
	if (typeof kv.delete === 'function') {
		kv.delete(name);
	} else {
		kv.put(name, null);
	}
	return _Utils_Tuple0;
};


var _Server_storageList = function (prefix) {
	var kv = _Server_kvApi();
	var start = String(prefix || '');
	if (start.indexOf('selm/') === 0) {
		throw _Server_error('Server.Storage keys under selm/ are reserved');
	}
	var keys = typeof kv.list === 'function' ? kv.list(start) : [];
	var filtered = [];
	for (var i = 0; i < keys.length; i++) {
		var k = String(keys[i]);
		if (k.indexOf('selm/') === 0) {
			continue;
		}
		if (start && k.indexOf(start) !== 0) {
			continue;
		}
		filtered.push(k);
	}
	filtered.sort();
	return _List_fromArray(filtered);
};


function _Server_envObject() {
	var env = _Server_current && _Server_current.env;
	if (!env) {
		throw _Server_error('Server.Env outside of Worker handle / durable onMessage/onAlarm');
	}
	return env;
}


function _Server_envBinding(name, kind) {
	var env = _Server_envObject();
	var key = String(name);
	var binding = env[key];
	if (binding === undefined || binding === null) {
		throw _Server_error('Server.Env missing binding: ' + key + ' (' + kind + ')');
	}
	return binding;
}


var _Server_envGet = function (name) {
	var env = _Server_envObject();
	var value = env[String(name)];
	if (typeof value === 'string') {
		return { $: 'Just', a: value };
	}
	return { $: 'Nothing' };
};


var _Server_envKvGet = F3(function (binding, key, cont) {
	return {
		$: 'Await',
		a: function () {
			var ns = _Server_envBinding(binding, 'KV');
			if (typeof ns.get !== 'function') {
				throw _Server_error('Server.Env.kvGet: ' + binding + ' is not a KV namespace');
			}
			return Promise.resolve(ns.get(String(key))).then(function (raw) {
				if (raw === undefined || raw === null) {
					return { $: 'Nothing' };
				}
				return { $: 'Just', a: String(raw) };
			});
		},
		b: cont
	};
});


var _Server_envKvPut = F4(function (binding, key, value, cont) {
	return {
		$: 'Await',
		a: function () {
			var ns = _Server_envBinding(binding, 'KV');
			if (typeof ns.put !== 'function') {
				throw _Server_error('Server.Env.kvPut: ' + binding + ' is not a KV namespace');
			}
			return Promise.resolve(ns.put(String(key), String(value))).then(function () {
				return _Utils_Tuple0;
			});
		},
		b: cont
	};
});


var _Server_envKvDelete = F3(function (binding, key, cont) {
	return {
		$: 'Await',
		a: function () {
			var ns = _Server_envBinding(binding, 'KV');
			if (typeof ns.delete !== 'function') {
				throw _Server_error('Server.Env.kvDelete: ' + binding + ' is not a KV namespace');
			}
			return Promise.resolve(ns.delete(String(key))).then(function () {
				return _Utils_Tuple0;
			});
		},
		b: cont
	};
});


var _Server_envR2Get = F3(function (binding, key, cont) {
	return {
		$: 'Await',
		a: function () {
			var bucket = _Server_envBinding(binding, 'R2');
			if (typeof bucket.get !== 'function') {
				throw _Server_error('Server.Env.r2Get: ' + binding + ' is not an R2 bucket');
			}
			return Promise.resolve(bucket.get(String(key))).then(function (obj) {
				if (!obj) {
					return { $: 'Nothing' };
				}
				if (typeof obj.text === 'function') {
					return Promise.resolve(obj.text()).then(function (text) {
						return { $: 'Just', a: String(text) };
					});
				}
				if (typeof obj === 'string') {
					return { $: 'Just', a: obj };
				}
				return { $: 'Just', a: String(obj) };
			});
		},
		b: cont
	};
});


var _Server_envR2Put = F4(function (binding, key, body, cont) {
	return {
		$: 'Await',
		a: function () {
			var bucket = _Server_envBinding(binding, 'R2');
			if (typeof bucket.put !== 'function') {
				throw _Server_error('Server.Env.r2Put: ' + binding + ' is not an R2 bucket');
			}
			return Promise.resolve(bucket.put(String(key), String(body))).then(function () {
				return _Utils_Tuple0;
			});
		},
		b: cont
	};
});


var _Server_envQueueSend = F3(function (binding, body, cont) {
	return {
		$: 'Await',
		a: function () {
			var queue = _Server_envBinding(binding, 'Queue');
			if (typeof queue.send !== 'function') {
				throw _Server_error('Server.Env.queueSend: ' + binding + ' is not a Queue producer');
			}
			return Promise.resolve(queue.send(String(body))).then(function () {
				return _Utils_Tuple0;
			});
		},
		b: cont
	};
});


function _Server_sqlBindings(params) {
	var values = _List_toArray(params);
	var out = [];
	for (var i = 0; i < values.length; i++) {
		out.push(JSON.parse(A2($selm$json$Json$Encode$encode, 0, values[i])));
	}
	return out;
}


function _Server_sqlExecRaw(sql, bindings) {
	var api = _Server_sqlApi();
	return api.exec.apply(api, [sql].concat(bindings));
}


function _Server_sqlRows(cursor) {
	if (!cursor) {
		return [];
	}
	if (typeof cursor.toArray === 'function') {
		return cursor.toArray();
	}
	return Array.from(cursor);
}


var _Server_sqlExec = F2(function (sql, params) {
	_Server_sqlExecRaw(sql, _Server_sqlBindings(params));
	return _Utils_Tuple0;
});


var _Server_sqlQuery = F2(function (sql, params) {
	var rows = _Server_sqlRows(_Server_sqlExecRaw(sql, _Server_sqlBindings(params)));
	var wrapped = [];
	for (var i = 0; i < rows.length; i++) {
		wrapped.push(_Json_wrap(rows[i]));
	}
	return _List_fromArray(wrapped);
});


var _Server_SQL_SCHEMA_TABLE = 'selm_sql_schema';


var _Server_sqlMigrate = F2(function (version, ddl) {
	var ver = version | 0;
	_Server_sqlExecRaw(
		'CREATE TABLE IF NOT EXISTS ' + _Server_SQL_SCHEMA_TABLE + ' (version INTEGER NOT NULL)',
		[]
	);
	var rows = _Server_sqlRows(
		_Server_sqlExecRaw('SELECT version FROM ' + _Server_SQL_SCHEMA_TABLE + ' LIMIT 1', [])
	);
	var current = rows.length ? (rows[0].version | 0) : 0;
	if (current >= ver) {
		return _Utils_Tuple0;
	}
	_Server_sqlExecRaw(ddl, []);
	if (rows.length) {
		_Server_sqlExecRaw(
			'UPDATE ' + _Server_SQL_SCHEMA_TABLE + ' SET version = ?',
			[ver]
		);
	} else {
		_Server_sqlExecRaw(
			'INSERT INTO ' + _Server_SQL_SCHEMA_TABLE + ' (version) VALUES (?)',
			[ver]
		);
	}
	return _Utils_Tuple0;
});


function _Server_tx(run) {
	return { $: 'Tx', run: run };
}


function _Server_txRun(tx, sql) {
	if (!tx || tx.$ !== 'Tx' || typeof tx.run !== 'function') {
		throw _Server_error('Database.Transaction: invalid transaction');
	}
	return tx.run(sql);
}


var _Server_txSucceed = function (value) {
	return _Server_tx(function () {
		return value;
	});
};


var _Server_txFail = _Server_tx(function () {
	throw _Server_error('Database.Transaction.fail');
});


var _Server_txMap = F2(function (fn, tx) {
	return _Server_tx(function (sql) {
		return fn(_Server_txRun(tx, sql));
	});
});


var _Server_txAndThen = F2(function (fn, tx) {
	return _Server_tx(function (sql) {
		return _Server_txRun(fn(_Server_txRun(tx, sql)), sql);
	});
});


var _Server_repoSqlite = { $: 'Config', adapter: 'sqlite' };


var _Server_repoTransaction = function (tx) {
	var api = _Server_sqlApi();
	try {
		api.exec('BEGIN');
		var value = _Server_txRun(tx, api);
		api.exec('COMMIT');
		return { $: 'Ok', a: value };
	} catch (err) {
		try {
			api.exec('ROLLBACK');
		} catch (_roll) {
			/* ignore */
		}
		var message = err && err.message ? err.message : String(err);
		return { $: 'Err', a: message };
	}
};


var _Server_repoOn = F2(function (_name, tx) {
	return _Server_repoTransaction(tx);
});


var _Server_securityUnrestricted = { $: 'UnrestrictedPolicy' };


var _Server_table = function (config) {
	return { $: 'Description', config: config };
};


var _Server_tableNamed = F2(function (name, config) {
	if (!name || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
		throw _Server_error('Database.Table: invalid table name');
	}
	return {
		$: 'Table',
		name: name,
		primary: config.primary,
		security: config.security
	};
});


var _Server_tableAccess = F2(function (table, token) {
	return {
		$: 'Rows',
		table: table,
		token: token,
		filters: [],
		mapFn: null,
		order: null,
		items: null
	};
});


function _Server_rowKeys(row) {
	var keys = [];
	for (var key in row) {
		if (Object.prototype.hasOwnProperty.call(row, key) && key !== '$') {
			keys.push(key);
		}
	}
	keys.sort();
	return keys;
}


function _Server_quoteIdent(name) {
	if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
		throw _Server_error('Database.Table: invalid SQL identifier');
	}
	return '"' + name + '"';
}


var _Server_tableInsert = F3(function (table, _token, row) {
	return _Server_tx(function (sql) {
		var keys = _Server_rowKeys(row);
		if (keys.length === 0) {
			throw _Server_error('Database.Table.insert: empty row');
		}
		var cols = keys.map(_Server_quoteIdent).join(', ');
		var placeholders = keys.map(function () {
			return '?';
		}).join(', ');
		var values = keys.map(function (key) {
			return row[key];
		});
		sql.exec.apply(
			sql,
			['INSERT INTO ' + _Server_quoteIdent(table.name) + ' (' + cols + ') VALUES (' + placeholders + ')'].concat(values)
		);
		return _Utils_Tuple0;
	});
});


function _Server_rowWhere(row) {
	var keys = _Server_rowKeys(row);
	return {
		sql: keys.map(function (key) {
			return _Server_quoteIdent(key) + ' = ?';
		}).join(' AND '),
		values: keys.map(function (key) {
			return row[key];
		})
	};
}


var _Server_tableUpdate = F4(function (table, _token, pred, change) {
	return _Server_tx(function (sql) {
		var rows = _Server_sqlRows(sql.exec('SELECT * FROM ' + _Server_quoteIdent(table.name)));
		for (var i = 0; i < rows.length; i++) {
			var before = rows[i];
			if (!pred(before)) {
				continue;
			}
			var after = change(before);
			var keys = _Server_rowKeys(after);
			var sets = keys.map(function (key) {
				return _Server_quoteIdent(key) + ' = ?';
			}).join(', ');
			var values = keys.map(function (key) {
				return after[key];
			});
			var where = _Server_rowWhere(before);
			sql.exec.apply(
				sql,
				['UPDATE ' + _Server_quoteIdent(table.name) + ' SET ' + sets + ' WHERE ' + where.sql]
					.concat(values)
					.concat(where.values)
			);
		}
		return _Utils_Tuple0;
	});
});


var _Server_tableRemove = F3(function (table, _token, pred) {
	return _Server_tx(function (sql) {
		var rows = _Server_sqlRows(sql.exec('SELECT * FROM ' + _Server_quoteIdent(table.name)));
		for (var i = 0; i < rows.length; i++) {
			var row = rows[i];
			if (!pred(row)) {
				continue;
			}
			var where = _Server_rowWhere(row);
			sql.exec.apply(
				sql,
				['DELETE FROM ' + _Server_quoteIdent(table.name) + ' WHERE ' + where.sql].concat(where.values)
			);
		}
		return _Utils_Tuple0;
	});
});


var _Server_btree = F2(function (_uniqueness, _accessor) {
	return { $: 'Index' };
});


var _Server_concurrently = function (index) {
	return index;
};


var _Server_foreignKey = F2(function (_accessor, _refs) {
	return { $: 'Constraint' };
});


var _Server_references = F2(function (_table, _accessor) {
	return { $: 'References' };
});


var _Server_rowsMap = F2(function (fn, rows) {
	if (rows.items) {
		return {
			$: 'Rows',
			table: rows.table,
			token: rows.token,
			filters: rows.filters,
			mapFn: null,
			order: null,
			items: rows.items.map(fn)
		};
	}
	return {
		$: 'Rows',
		table: rows.table,
		token: rows.token,
		filters: rows.filters.slice(),
		mapFn: rows.mapFn ? function (row) {
			return fn(rows.mapFn(row));
		} : fn,
		order: rows.order,
		items: null
	};
});


var _Server_rowsFilter = F2(function (pred, rows) {
	if (rows.items) {
		return {
			$: 'Rows',
			table: rows.table,
			token: rows.token,
			filters: rows.filters,
			mapFn: rows.mapFn,
			order: rows.order,
			items: rows.items.filter(pred)
		};
	}
	return {
		$: 'Rows',
		table: rows.table,
		token: rows.token,
		filters: rows.filters.concat([pred]),
		mapFn: rows.mapFn,
		order: rows.order,
		items: null
	};
});


var _Server_rowsOrderBy = F2(function (keyFn, rows) {
	return _Server_rowsOrder(keyFn, false, rows);
});


var _Server_rowsOrderByDesc = F2(function (keyFn, rows) {
	return _Server_rowsOrder(keyFn, true, rows);
});


function _Server_rowsOrder(keyFn, desc, rows) {
	if (rows.items) {
		var copy = rows.items.slice().sort(function (a, b) {
			var ka = keyFn(a);
			var kb = keyFn(b);
			if (ka < kb) {
				return desc ? 1 : -1;
			}
			if (ka > kb) {
				return desc ? -1 : 1;
			}
			return 0;
		});
		return {
			$: 'Rows',
			table: rows.table,
			token: rows.token,
			filters: rows.filters,
			mapFn: rows.mapFn,
			order: rows.order,
			items: copy
		};
	}
	return {
		$: 'Rows',
		table: rows.table,
		token: rows.token,
		filters: rows.filters.slice(),
		mapFn: rows.mapFn,
		order: { keyFn: keyFn, desc: desc },
		items: null
	};
}


function _Server_materializeRows(rows, sql) {
	if (rows.items) {
		return rows.items.slice();
	}
	var raw = _Server_sqlRows(sql.exec('SELECT * FROM ' + _Server_quoteIdent(rows.table.name)));
	var out = [];
	for (var i = 0; i < raw.length; i++) {
		var row = raw[i];
		var keep = true;
		for (var f = 0; f < rows.filters.length; f++) {
			if (!rows.filters[f](row)) {
				keep = false;
				break;
			}
		}
		if (!keep) {
			continue;
		}
		out.push(rows.mapFn ? rows.mapFn(row) : row);
	}
	if (rows.order) {
		var keyFn = rows.order.keyFn;
		var desc = rows.order.desc;
		out.sort(function (a, b) {
			var ka = keyFn(a);
			var kb = keyFn(b);
			if (ka < kb) {
				return desc ? 1 : -1;
			}
			if (ka > kb) {
				return desc ? -1 : 1;
			}
			return 0;
		});
	}
	return out;
}


var _Server_rowsSelectAll = function (rows) {
	return _Server_tx(function (sql) {
		return {
			$: 'Rows',
			table: rows.table,
			token: rows.token,
			filters: [],
			mapFn: null,
			order: null,
			items: _Server_materializeRows(rows, sql)
		};
	});
};


var _Server_rowsSelect = function (rows) {
	return _Server_tx(function (sql) {
		var items = _Server_materializeRows(rows, sql);
		if (items.length !== 1) {
			throw _Server_error('Database.Rows.select expected 1 row, got ' + items.length);
		}
		return items[0];
	});
};


var _Server_rowsCount = function (rows) {
	return _Server_tx(function (sql) {
		if (rows.filters.length || rows.mapFn || rows.order) {
			return _Server_materializeRows(rows, sql).length;
		}
		var got = _Server_sqlRows(
			sql.exec('SELECT COUNT(*) AS c FROM ' + _Server_quoteIdent(rows.table.name))
		);
		return got.length ? (got[0].c | 0) : 0;
	});
};


var _Server_rowsToList = function (rows) {
	if (!rows.items) {
		throw _Server_error('Database.Rows.toList requires selectAll first');
	}
	return _List_fromArray(rows.items);
};


var _Server_rowsLength = function (rows) {
	if (!rows.items) {
		throw _Server_error('Database.Rows.length requires selectAll first');
	}
	return rows.items.length;
};


var _Server_callMap = F4(function (subject, timeoutMs, makeMsg, toResponse) {
	var msg = _Server_makeCallMsg(makeMsg);
	return _Server_withTimeout(timeoutMs, _Server_invoke(subject, 'call', msg)).then(
		function (result) {
			if (!result.ok) {
				return _Server_responseError(
					500,
					_Server_callErrorToString(result.error || { $: 'NoReply' })
				);
			}
			return toResponse(result.reply);
		},
		function (err) {
			var message = err && err.message ? err.message : String(err);
			return _Server_responseError(
				500,
				_Server_callErrorToString(_Server_classifyTransportError(message))
			);
		}
	);
});


var _Server_tryCallMap = F4(function (subject, timeoutMs, makeMsg, toResponse) {
	return _Server_tryCallHelp(subject, timeoutMs, makeMsg).then(function (result) {
		return toResponse(result);
	});
});


var _Server_forward = F2(function (subject, request) {
	if (!_Server_current || !_Server_current.program) {
		return _Server_responseError(500, 'Server.forward outside of Worker handle');
	}
	var program = _Server_current.program;
	var kind = _Server_subjectKind(subject);
	var objectId = _Server_subjectObjectId(subject);
	if (!_Server_childByName(program, kind)) {
		return _Server_responseError(404, 'unknown child: ' + kind);
	}
	return _Server_stubFetch(program, kind, objectId, 'http', {
		v: _Server_MAILBOX_VERSION,
		http: {
			method: request.method,
			url: request.url,
			path: request.path
		}
	}).then(function (response) {
		if (response.status === 503 && response.headers.get('x-selm-crash') === '1') {
			if (subject.instance != null && subject.instance !== '') {
				return response;
			}
			return _Server_applyRestart(program, kind).then(function () {
				return response;
			});
		}
		return response;
	}).catch(function (err) {
		var message = err && err.message ? err.message : String(err);
		return _Server_responseError(500, message);
	});
});


function _Server_maybeThenableBody(status, contentType, body) {
	var headers = { 'content-type': contentType };
	if (body && typeof body.then === 'function') {
		return body.then(function (text) {
			return new Response(String(text), { status: status, headers: headers });
		}, function (err) {
			var message = err && err.message ? err.message : 'crashed';
			return new Response(message, { status: 500, headers: headers });
		});
	}
	return new Response(body, { status: status, headers: headers });
}


var _Server_text = F2(function (status, body) {
	return _Server_maybeThenableBody(status, 'text/plain;charset=utf-8', body);
});


var _Server_html = F2(function (status, body) {
	return _Server_maybeThenableBody(status, 'text/html;charset=utf-8', body);
});


/** In-object mailbox / http / restart dispatch (RPC or fetch mailbox). */
var _Server_objectInvoke = function (program) {
	return function (self, kind, objectId, op, bodyObj) {
		var childConfig = _Server_childByName(program, kind);
		if (!childConfig) {
			return Promise.resolve(_Server_responseError(404, 'unknown child: ' + kind));
		}
		var storage = self.ctx.storage;
		if (op === 'restart') {
			return _Server_clearModel(storage).then(function () {
				return new Response(null, { status: 204 });
			});
		}
		var prev = _Server_pushAmbient({
			program: program,
			env: self.env,
			ctx: self.ctx,
			child: objectId
		});
		var run;
		try {
			if (op === 'http') {
				var http = bodyObj && bodyObj.http;
				if (!http || typeof http !== 'object') {
					_Server_popAmbient(prev);
					return Promise.resolve(_Server_responseError(500, 'durable http body is invalid'));
				}
				var request = {
					method: String(http.method || 'GET'),
					url: String(http.url || ''),
					path: String(http.path || '/')
				};
				run = _Server_runHttp(self, childConfig, kind, objectId, request);
			} else {
				var msgValue = _Server_parseMailboxBody(
					bodyObj == null ? '{}' : JSON.stringify(bodyObj)
				);
				run = _Server_runMailbox(self, childConfig, kind, objectId, op, msgValue);
			}
		} catch (err) {
			_Server_popAmbient(prev);
			var syncMessage = err && err.message ? err.message : String(err);
			return Promise.resolve(_Server_responseError(500, syncMessage));
		}
		return Promise.resolve(run)
			.catch(function (err) {
				var message = err && err.message ? err.message : String(err);
				return _Server_responseError(500, message);
			})
			.finally(function () {
				_Server_popAmbient(prev);
			});
	};
};


/** Durable Object RPC entry — preferred over synthetic fetch mailbox. */
var _Server_objectMailbox = function (program) {
	return function (self, kind, objectId, op, bodyObj) {
		return _Server_objectInvoke(program)(self, kind, objectId || kind, op || 'call', bodyObj || {});
	};
};


/** Durable Object `fetch` — WebSocket upgrade, or internal mailbox (token + path). */
var _Server_objectFetch = function (program) {
	return function (self, webRequest) {
		if (_Server_isWebSocketUpgrade(webRequest)) {
			var prevWs = _Server_pushAmbient({
				program: program,
				env: self.env,
				ctx: self.ctx,
				child: _Server_SOCKET_KIND
			});
			return _Server_acceptSocketUpgrade(self, program, webRequest)
				.catch(function (err) {
					var message = err && err.message ? err.message : String(err);
					return _Server_responseError(500, message);
				})
				.finally(function () {
					_Server_popAmbient(prevWs);
				});
		}
		if (!_Server_isInternalMailboxFetch(webRequest, self.env)) {
			return Promise.resolve(
				_Server_responseError(404, 'durable fetch: use selmMailbox or WebSocket upgrade')
			);
		}
		var kind = webRequest.headers.get('x-selm-child') || '';
		var objectId = webRequest.headers.get('x-selm-object') || kind;
		var op = webRequest.headers.get('x-selm-op') || 'call';
		return webRequest.text().then(function (raw) {
			var bodyObj = {};
			if (raw) {
				try {
					bodyObj = JSON.parse(raw);
				} catch (_e) {
					throw _Server_error('durable mailbox body is not valid JSON');
				}
			}
			return _Server_objectInvoke(program)(self, kind, objectId, op, bodyObj);
		}).catch(function (err) {
			var message = err && err.message ? err.message : String(err);
			return _Server_responseError(500, message);
		});
	};
};


/** Durable Object `alarm` — scheduled wake for a named child. */
var _Server_objectAlarm = function (program) {
	return function (self, alarmInfo) {
		var storage = self.ctx.storage;
		return Promise.resolve(storage.get(_Server_CHILD_KEY)).then(function (kind) {
			if (!kind) {
				return _Server_responseError(500, 'durable alarm: unknown child name');
			}
			var childConfig = _Server_childByName(program, kind);
			if (!childConfig) {
				return _Server_responseError(404, 'unknown child: ' + kind);
			}
			return Promise.resolve(storage.get(_Server_OBJECT_KEY)).then(function (storedObject) {
				var objectId = storedObject || kind;
				var prev = _Server_pushAmbient({
					program: program,
					env: self.env,
					ctx: self.ctx,
					child: objectId,
					alarmInfo: _Server_normalizeAlarmInfo(alarmInfo)
				});
				return _Server_runAlarm(self, childConfig, kind, objectId).finally(function () {
					_Server_popAmbient(prev);
				});
			});
		}).catch(function (err) {
			var message = err && err.message ? err.message : String(err);
			return _Server_responseError(500, message);
		});
	};
};


/** Worker gate — WS upgrade to socket hub, else `handle` with ambient env. */
var _Server_gateFetch = function (program) {
	return function (webRequest, env, ctx) {
		var prev = _Server_pushAmbient({ program: program, env: env, ctx: ctx });
		try {
			_Server_ensureCore(program);
			var upgrade = _Server_socketUpgradeResponse(program, webRequest);
			if (upgrade) {
				return Promise.resolve(upgrade).finally(function () {
					_Server_popAmbient(prev);
				});
			}
			return _Fetch_fromWebRequestAsync(webRequest)
				.then(function (request) {
					return program.config.handle(request);
				})
				.catch(function (err) {
					var message = err && err.message ? err.message : String(err);
					return _Server_responseError(500, message);
				})
				.finally(function () {
					_Server_popAmbient(prev);
				});
		} catch (err) {
			_Server_popAmbient(prev);
			var message = err && err.message ? err.message : String(err);
			return Promise.resolve(_Server_responseError(500, message));
		}
	};
};


var _Server_SOCKET_KIND = 'selm/socket';
var _Server_TOPIC_PREFIX = 'selm/channel/topic/';


var _Server_channelDefine = function (config) {
	return { $: 'Channel', config: config };
};


var _Server_socketChannel = function (channel) {
	return { $: 'Mounted', channel: channel };
};


var _Server_socketMount = F2(function (path, config) {
	return {
		$: 'Mount',
		path: path,
		connect: config.connect,
		channels: _Server_listToArray(config.channels)
	};
});


var _Server_socketSupervised = function (mounts) {
	var list = _Server_listToArray(mounts);
	var unitDecoder = $selm$json$Json$Decode$succeed(_Utils_Tuple0);
	var nothing = { $: 'Nothing' };
	return {
		$: 'Child',
		config: {
			name: { $: 'Name', a: _Server_SOCKET_KIND },
			isSocketHub: true,
			mounts: list,
			init: function () {
				return _Utils_Tuple0;
			},
			encodeModel: function () {
				return _Json_wrap(null);
			},
			decodeModel: unitDecoder,
			encodeMsg: function () {
				return _Json_wrap(null);
			},
			decodeMsg: unitDecoder,
			encodeReply: function () {
				return _Json_wrap(null);
			},
			decodeReply: unitDecoder,
			migrate: F2(function (from) {
				return {
					$: 'Err',
					a: 'unsupported schema version ' + String(from)
				};
			}),
			onMessage: F2(function () {
				return { $: 'Continue', a: _Utils_Tuple0, b: nothing };
			}),
			onAlarm: function () {
				return { $: 'Continue', a: _Utils_Tuple0, b: nothing };
			}
		}
	};
};


function _Server_socketMounts(program) {
	var child = _Server_childByName(program, _Server_SOCKET_KIND);
	return child && child.mounts ? child.mounts : [];
}


function _Server_findSocketMount(program, pathname) {
	var mounts = _Server_socketMounts(program);
	for (var i = 0; i < mounts.length; i++) {
		if (mounts[i].path === pathname) {
			return mounts[i];
		}
	}
	return null;
}


function _Server_isWebSocketUpgrade(webRequest) {
	var upgrade = webRequest.headers.get('Upgrade') || webRequest.headers.get('upgrade') || '';
	return String(upgrade).toLowerCase() === 'websocket';
}


function _Server_socketUpgradeResponse(program, webRequest) {
	if (!_Server_isWebSocketUpgrade(webRequest)) {
		return null;
	}
	var url = new URL(webRequest.url);
	var mount = _Server_findSocketMount(program, url.pathname);
	if (!mount) {
		return _Server_responseError(404, 'no socket mount for ' + url.pathname);
	}
	var ns = _Server_namespace(program);
	if (!ns) {
		return _Server_responseError(
			500,
			'Durable binding missing. Add [[durable_objects.bindings]] for the Server.binding name.'
		);
	}
	var stub = ns.get(ns.idFromName(_Server_SOCKET_KIND));
	return stub.fetch(webRequest);
}


function _Server_valueToJson(value) {
	return JSON.parse(A2($selm$json$Json$Encode$encode, 0, value));
}


function _Server_jsonToValue(json) {
	return _Json_wrap(json);
}


function _Server_topicStorageKey(topicJson) {
	return _Server_TOPIC_PREFIX + JSON.stringify(topicJson);
}


function _Server_sendJson(ws, obj) {
	ws.send(JSON.stringify(obj));
}


function _Server_channelFromMounted(mounted) {
	return mounted && mounted.channel ? mounted.channel : null;
}


function _Server_firstChannel(channels) {
	if (!channels || !channels.length) {
		return null;
	}
	return _Server_channelFromMounted(channels[0]);
}


function _Server_loadTopicState(storage, channel, topicJson) {
	var key = _Server_topicStorageKey(topicJson);
	return Promise.resolve(storage.get(key)).then(function (raw) {
		if (raw === undefined || raw === null || raw === '') {
			return null;
		}
		var text = typeof raw === 'string' ? raw : JSON.stringify(raw);
		var decoded = A2($selm$json$Json$Decode$decodeString, channel.config.decodeState, text);
		if (decoded.$ !== 'Ok') {
			throw _Server_error('channel state decode failed');
		}
		return decoded.a;
	});
}


function _Server_saveTopicState(storage, channel, topicJson, state) {
	var key = _Server_topicStorageKey(topicJson);
	var json = A2($selm$json$Json$Encode$encode, 0, channel.config.encodeState(state));
	return Promise.resolve(storage.put(key, json));
}


function _Server_broadcastDown(self, channel, topicJson, down) {
	var payload = _Server_valueToJson(channel.config.encodeDown(down));
	var sockets = typeof self.ctx.getWebSockets === 'function' ? self.ctx.getWebSockets() : [];
	for (var i = 0; i < sockets.length; i++) {
		var ws = sockets[i];
		var att = null;
		try {
			att = typeof ws.deserializeAttachment === 'function' ? ws.deserializeAttachment() : null;
		} catch (_e) {
			att = null;
		}
		if (!att || att.topicJson === undefined) {
			continue;
		}
		if (JSON.stringify(att.topicJson) !== JSON.stringify(topicJson)) {
			continue;
		}
		_Server_sendJson(ws, {
			v: 1,
			kind: 'down',
			topic: att.topicJson,
			payload: payload
		});
	}
}


function _Server_handleSocketJoin(self, channel, attachment, msg) {
	var topicDecoded = A2(
		$selm$json$Json$Decode$decodeString,
		channel.config.decodeTopic,
		JSON.stringify(msg.topic)
	);
	if (topicDecoded.$ !== 'Ok') {
		_Server_sendJson(self._selm_activeWs, {
			v: 1,
			kind: 'join_refused',
			joinRef: msg.joinRef || null,
			reason: 'Invalid'
		});
		return Promise.resolve();
	}
	var topic = topicDecoded.a;
	var topicJson = msg.topic;
	var joined = A2(channel.config.join, attachment.session, topic);
	if (joined.$ !== 'Ok') {
		var reason = joined.a && joined.a.$ ? joined.a.$ : 'Forbidden';
		_Server_sendJson(self._selm_activeWs, {
			v: 1,
			kind: 'join_refused',
			joinRef: msg.joinRef || null,
			reason: reason
		});
		return Promise.resolve();
	}
	return _Server_loadTopicState(self.ctx.storage, channel, topicJson).then(function (existing) {
		var state = existing !== null ? existing : joined.a.a;
		var reply = existing !== null ? state : joined.a.b;
		return _Server_saveTopicState(self.ctx.storage, channel, topicJson, state).then(function () {
			attachment.topicJson = topicJson;
			attachment.joinRef = msg.joinRef || null;
			if (typeof self._selm_activeWs.serializeAttachment === 'function') {
				self._selm_activeWs.serializeAttachment(attachment);
			}
			_Server_sendJson(self._selm_activeWs, {
				v: 1,
				kind: 'join_ok',
				joinRef: msg.joinRef || null,
				topic: topicJson,
				reply: _Server_valueToJson(channel.config.encodeReply(reply))
			});
		});
	});
}


function _Server_handleSocketUp(self, channel, attachment, msg) {
	if (attachment.topicJson === undefined || attachment.topicJson === null) {
		_Server_sendJson(self._selm_activeWs, {
			v: 1,
			kind: 'error',
			message: 'not joined'
		});
		return Promise.resolve();
	}
	var upDecoded = A2(
		$selm$json$Json$Decode$decodeString,
		channel.config.decodeUp,
		JSON.stringify(msg.payload)
	);
	if (upDecoded.$ !== 'Ok') {
		_Server_sendJson(self._selm_activeWs, {
			v: 1,
			kind: 'error',
			message: 'bad up'
		});
		return Promise.resolve();
	}
	var topicJson = attachment.topicJson;
	return _Server_loadTopicState(self.ctx.storage, channel, topicJson).then(function (state) {
		if (state === null) {
			throw _Server_error('channel topic has no state');
		}
		var result = A3(
			channel.config.handleIn,
			attachment.session,
			upDecoded.a,
			state
		);
		var nextState = result.a;
		var downs = _Server_listToArray(result.b);
		return _Server_saveTopicState(self.ctx.storage, channel, topicJson, nextState).then(function () {
			for (var i = 0; i < downs.length; i++) {
				_Server_broadcastDown(self, channel, topicJson, downs[i]);
			}
		});
	});
}


function _Server_handleSocketMessage(self, channel, ws, raw) {
	var attachment = {};
	try {
		attachment = typeof ws.deserializeAttachment === 'function' ? (ws.deserializeAttachment() || {}) : {};
	} catch (_e) {
		attachment = {};
	}
	self._selm_activeWs = ws;
	var msg;
	try {
		msg = typeof raw === 'string' ? JSON.parse(raw) : JSON.parse(String(raw));
	} catch (_parse) {
		_Server_sendJson(ws, { v: 1, kind: 'error', message: 'invalid json' });
		return Promise.resolve();
	}
	if (!msg || typeof msg !== 'object') {
		_Server_sendJson(ws, { v: 1, kind: 'error', message: 'invalid message' });
		return Promise.resolve();
	}
	if (msg.kind === 'join') {
		return _Server_handleSocketJoin(self, channel, attachment, msg);
	}
	if (msg.kind === 'up') {
		return _Server_handleSocketUp(self, channel, attachment, msg);
	}
	if (msg.kind === 'leave') {
		attachment.topicJson = undefined;
		attachment.joinRef = null;
		if (typeof ws.serializeAttachment === 'function') {
			ws.serializeAttachment(attachment);
		}
		return Promise.resolve();
	}
	_Server_sendJson(ws, { v: 1, kind: 'error', message: 'unknown kind' });
	return Promise.resolve();
}


function _Server_acceptSocketUpgrade(self, program, webRequest) {
	var url = new URL(webRequest.url);
	var mount = _Server_findSocketMount(program, url.pathname);
	if (!mount) {
		return Promise.resolve(_Server_responseError(404, 'no socket mount for ' + url.pathname));
	}
	var request = _Fetch_fromWebRequest(webRequest);
	var connected = mount.connect(request);
	if (connected.$ !== 'Ok') {
		var refusal = connected.a && connected.a.$ ? connected.a.$ : 'Forbidden';
		return Promise.resolve(_Server_responseError(401, 'socket connect refused: ' + refusal));
	}
	var channel = _Server_firstChannel(mount.channels);
	if (!channel) {
		return Promise.resolve(_Server_responseError(500, 'socket mount has no channels'));
	}
	if (typeof WebSocketPair === 'undefined') {
		return Promise.resolve(_Server_responseError(500, 'WebSocketPair is not available'));
	}
	var pair = new WebSocketPair();
	var client = pair[0];
	var server = pair[1];
	var attachment = {
		session: connected.a,
		mountPath: mount.path
	};
	if (self.ctx && typeof self.ctx.acceptWebSocket === 'function') {
		self.ctx.acceptWebSocket(server);
	} else if (typeof server.accept === 'function') {
		server.accept();
	}
	if (typeof server.serializeAttachment === 'function') {
		server.serializeAttachment(attachment);
	}
	self._selm_socketChannel = channel;
	_Server_log('socket_accept', { path: mount.path });
	return Promise.resolve(_Server_switchingProtocols(client));
}


function _Server_switchingProtocols(client) {
	try {
		return new Response(null, { status: 101, webSocket: client });
	} catch (_err) {
		return {
			status: 101,
			webSocket: client,
			ok: false,
			headers: new Headers(),
			text: function () {
				return Promise.resolve('');
			}
		};
	}
}


function _Server_primarySocketChannel(program) {
	var mounts = _Server_socketMounts(program);
	for (var i = 0; i < mounts.length; i++) {
		var channel = _Server_firstChannel(mounts[i].channels);
		if (channel) {
			return channel;
		}
	}
	return null;
}


var _Server_objectWebSocketMessage = function (program) {
	return function (self, ws, message) {
		var channel = _Server_primarySocketChannel(program);
		if (!channel) {
			return Promise.resolve();
		}
		var prev = _Server_pushAmbient({
			program: program,
			env: self.env,
			ctx: self.ctx,
			child: _Server_SOCKET_KIND
		});
		return _Server_handleSocketMessage(self, channel, ws, message).catch(function (err) {
			var text = err && err.message ? err.message : String(err);
			try {
				_Server_sendJson(ws, { v: 1, kind: 'error', message: text });
			} catch (_send) {
				/* ignore */
			}
		}).finally(function () {
			_Server_popAmbient(prev);
		});
	};
};


var _Server_objectWebSocketClose = function (_program) {
	return function (_self, _ws) {
		return Promise.resolve();
	};
};


var _Server_objectWebSocketError = function (_program) {
	return function (_self, _ws) {
		return Promise.resolve();
	};
};



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.init,
		impl.update,
		impl.subscriptions,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$selm$core$Result$isOk(result) || _Debug_crash(2 /**/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$selm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export_UNUSED(exports)
{
	scope['Selm']
		? _Platform_mergeExportsProd(scope['Selm'], exports)
		: scope['Selm'] = exports;
	// `Elm` stays as an alias so older embed snippets and Elm-package demos keep working.
	scope['Elm'] = scope['Selm'];
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export(exports)
{
	scope['Selm']
		? _Platform_mergeExportsDebug('Selm', scope['Selm'], exports)
		: scope['Selm'] = exports;
	// `Elm` stays as an alias so older embed snippets and Elm-package demos keep working.
	scope['Elm'] = scope['Selm'];
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}



function _Hash_bytesToU8(bytes)
{
	return new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}


function _Hash_u8ToBytes(u8)
{
	var copy = new Uint8Array(u8.byteLength);
	copy.set(u8);
	return new DataView(copy.buffer);
}


function _Hash_nodeCrypto()
{
	try
	{
		if (typeof require === 'function')
		{
			return require('node:crypto');
		}
	}
	catch (_err)
	{
	}
	return null;
}


function _Hash_sha256Node(u8)
{
	var crypto = _Hash_nodeCrypto();
	if (!crypto)
	{
		return null;
	}
	return new Uint8Array(crypto.createHash('sha256').update(u8).digest());
}


function _Hash_hmacSha256Node(key, message)
{
	var crypto = _Hash_nodeCrypto();
	if (!crypto)
	{
		return null;
	}
	return new Uint8Array(
		crypto.createHmac('sha256', key).update(message).digest()
	);
}


// Pure SHA-256 (FIPS 180-4) for Workers without nodejs_compat.

var _Hash_K = new Uint32Array([
	0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
	0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
	0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
	0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
	0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
	0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
	0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
	0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);


function _Hash_rotr(x, n)
{
	return (x >>> n) | (x << (32 - n));
}


function _Hash_sha256Pure(u8)
{
	var bitLenHi = Math.floor(u8.byteLength / 0x20000000);
	var bitLenLo = (u8.byteLength << 3) >>> 0;
	var withPad = u8.byteLength + 1;
	var padLen = (withPad % 64 <= 56) ? (56 - (withPad % 64)) : (120 - (withPad % 64));
	var total = withPad + padLen + 8;
	var buf = new Uint8Array(total);
	buf.set(u8);
	buf[u8.byteLength] = 0x80;
	var view = new DataView(buf.buffer);
	view.setUint32(total - 8, bitLenHi, false);
	view.setUint32(total - 4, bitLenLo, false);

	var h0 = 0x6a09e667;
	var h1 = 0xbb67ae85;
	var h2 = 0x3c6ef372;
	var h3 = 0xa54ff53a;
	var h4 = 0x510e527f;
	var h5 = 0x9b05688c;
	var h6 = 0x1f83d9ab;
	var h7 = 0x5be0cd19;
	var w = new Uint32Array(64);

	for (var offset = 0; offset < total; offset += 64)
	{
		for (var i = 0; i < 16; i++)
		{
			w[i] = view.getUint32(offset + i * 4, false);
		}
		for (var j = 16; j < 64; j++)
		{
			var s0 = _Hash_rotr(w[j - 15], 7) ^ _Hash_rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
			var s1 = _Hash_rotr(w[j - 2], 17) ^ _Hash_rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
			w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
		}

		var a = h0;
		var b = h1;
		var c = h2;
		var d = h3;
		var e = h4;
		var f = h5;
		var g = h6;
		var h = h7;

		for (var t = 0; t < 64; t++)
		{
			var S1 = _Hash_rotr(e, 6) ^ _Hash_rotr(e, 11) ^ _Hash_rotr(e, 25);
			var ch = (e & f) ^ (~e & g);
			var temp1 = (h + S1 + ch + _Hash_K[t] + w[t]) >>> 0;
			var S0 = _Hash_rotr(a, 2) ^ _Hash_rotr(a, 13) ^ _Hash_rotr(a, 22);
			var maj = (a & b) ^ (a & c) ^ (b & c);
			var temp2 = (S0 + maj) >>> 0;

			h = g;
			g = f;
			f = e;
			e = (d + temp1) >>> 0;
			d = c;
			c = b;
			b = a;
			a = (temp1 + temp2) >>> 0;
		}

		h0 = (h0 + a) >>> 0;
		h1 = (h1 + b) >>> 0;
		h2 = (h2 + c) >>> 0;
		h3 = (h3 + d) >>> 0;
		h4 = (h4 + e) >>> 0;
		h5 = (h5 + f) >>> 0;
		h6 = (h6 + g) >>> 0;
		h7 = (h7 + h) >>> 0;
	}

	var out = new Uint8Array(32);
	var outView = new DataView(out.buffer);
	outView.setUint32(0, h0, false);
	outView.setUint32(4, h1, false);
	outView.setUint32(8, h2, false);
	outView.setUint32(12, h3, false);
	outView.setUint32(16, h4, false);
	outView.setUint32(20, h5, false);
	outView.setUint32(24, h6, false);
	outView.setUint32(28, h7, false);
	return out;
}


function _Hash_sha256Bytes(u8)
{
	return _Hash_sha256Node(u8) || _Hash_sha256Pure(u8);
}


function _Hash_hmacSha256Pure(keyU8, messageU8)
{
	var block = 64;
	var key = keyU8;
	if (key.byteLength > block)
	{
		key = _Hash_sha256Pure(key);
	}
	var keyPad = new Uint8Array(block);
	keyPad.set(key);

	var ipad = new Uint8Array(block);
	var opad = new Uint8Array(block);
	for (var i = 0; i < block; i++)
	{
		ipad[i] = keyPad[i] ^ 0x36;
		opad[i] = keyPad[i] ^ 0x5c;
	}

	var inner = new Uint8Array(block + messageU8.byteLength);
	inner.set(ipad);
	inner.set(messageU8, block);
	var innerHash = _Hash_sha256Pure(inner);

	var outer = new Uint8Array(block + 32);
	outer.set(opad);
	outer.set(innerHash, block);
	return _Hash_sha256Pure(outer);
}


function _Hash_sha256(bytes)
{
	return _Hash_u8ToBytes(_Hash_sha256Bytes(_Hash_bytesToU8(bytes)));
}


var _Hash_hmacSha256 = F2(function (key, message)
{
	var keyU8 = _Hash_bytesToU8(key);
	var messageU8 = _Hash_bytesToU8(message);
	var digest = _Hash_hmacSha256Node(keyU8, messageU8) || _Hash_hmacSha256Pure(keyU8, messageU8);
	return _Hash_u8ToBytes(digest);
});


var _Hash_equal = F2(function (left, right)
{
	var a = _Hash_bytesToU8(left);
	var b = _Hash_bytesToU8(right);
	if (a.byteLength !== b.byteLength)
	{
		return false;
	}
	var diff = 0;
	for (var i = 0; i < a.byteLength; i++)
	{
		diff |= a[i] ^ b[i];
	}
	return diff === 0;
});


function _Hash_toHex(bytes)
{
	var u8 = _Hash_bytesToU8(bytes);
	var hex = '';
	for (var i = 0; i < u8.byteLength; i++)
	{
		var byte = u8[i];
		hex += (byte < 16 ? '0' : '') + byte.toString(16);
	}
	return hex;
}


function _Hash_fromHex(string)
{
	var raw = String(string);
	if (raw.length % 2 !== 0)
	{
		return $selm$core$Maybe$Nothing;
	}
	if (!/^[0-9a-fA-F]*$/.test(raw))
	{
		return $selm$core$Maybe$Nothing;
	}
	var out = new Uint8Array(raw.length / 2);
	for (var i = 0; i < out.byteLength; i++)
	{
		out[i] = parseInt(raw.substr(i * 2, 2), 16);
	}
	return $selm$core$Maybe$Just(_Hash_u8ToBytes(out));
}


// BYTES

function _Bytes_width(bytes)
{
	return bytes.byteLength;
}

var _Bytes_getHostEndianness = F2(function(le, be)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(new Uint8Array(new Uint32Array([1]))[0] === 1 ? le : be));
	});
});


// ENCODERS

function _Bytes_encode(encoder)
{
	var mutableBytes = new DataView(new ArrayBuffer($selm$bytes$Bytes$Encode$getWidth(encoder)));
	$selm$bytes$Bytes$Encode$write(encoder)(mutableBytes)(0);
	return mutableBytes;
}


// SIGNED INTEGERS

var _Bytes_write_i8  = F3(function(mb, i, n) { mb.setInt8(i, n); return i + 1; });
var _Bytes_write_i16 = F4(function(mb, i, n, isLE) { mb.setInt16(i, n, isLE); return i + 2; });
var _Bytes_write_i32 = F4(function(mb, i, n, isLE) { mb.setInt32(i, n, isLE); return i + 4; });


// UNSIGNED INTEGERS

var _Bytes_write_u8  = F3(function(mb, i, n) { mb.setUint8(i, n); return i + 1 ;});
var _Bytes_write_u16 = F4(function(mb, i, n, isLE) { mb.setUint16(i, n, isLE); return i + 2; });
var _Bytes_write_u32 = F4(function(mb, i, n, isLE) { mb.setUint32(i, n, isLE); return i + 4; });


// FLOATS

var _Bytes_write_f32 = F4(function(mb, i, n, isLE) { mb.setFloat32(i, n, isLE); return i + 4; });
var _Bytes_write_f64 = F4(function(mb, i, n, isLE) { mb.setFloat64(i, n, isLE); return i + 8; });


// BYTES

var _Bytes_write_bytes = F3(function(mb, offset, bytes)
{
	for (var i = 0, len = bytes.byteLength, limit = len - 4; i <= limit; i += 4)
	{
		mb.setUint32(offset + i, bytes.getUint32(i));
	}
	for (; i < len; i++)
	{
		mb.setUint8(offset + i, bytes.getUint8(i));
	}
	return offset + len;
});


// STRINGS

function _Bytes_getStringWidth(string)
{
	for (var width = 0, i = 0; i < string.length; i++)
	{
		var code = string.charCodeAt(i);
		width +=
			(code < 0x80) ? 1 :
			(code < 0x800) ? 2 :
			(code < 0xD800 || 0xDBFF < code) ? 3 : (i++, 4);
	}
	return width;
}

var _Bytes_write_string = F3(function(mb, offset, string)
{
	for (var i = 0; i < string.length; i++)
	{
		var code = string.charCodeAt(i);
		offset +=
			(code < 0x80)
				? (mb.setUint8(offset, code)
				, 1
				)
				:
			(code < 0x800)
				? (mb.setUint16(offset, 0xC080 /* 0b1100000010000000 */
					| (code >>> 6 & 0x1F /* 0b00011111 */) << 8
					| code & 0x3F /* 0b00111111 */)
				, 2
				)
				:
			(code < 0xD800 || 0xDBFF < code)
				? (mb.setUint16(offset, 0xE080 /* 0b1110000010000000 */
					| (code >>> 12 & 0xF /* 0b00001111 */) << 8
					| code >>> 6 & 0x3F /* 0b00111111 */)
				, mb.setUint8(offset + 2, 0x80 /* 0b10000000 */
					| code & 0x3F /* 0b00111111 */)
				, 3
				)
				:
			(code = (code - 0xD800) * 0x400 + string.charCodeAt(++i) - 0xDC00 + 0x10000
			, mb.setUint32(offset, 0xF0808080 /* 0b11110000100000001000000010000000 */
				| (code >>> 18 & 0x7 /* 0b00000111 */) << 24
				| (code >>> 12 & 0x3F /* 0b00111111 */) << 16
				| (code >>> 6 & 0x3F /* 0b00111111 */) << 8
				| code & 0x3F /* 0b00111111 */)
			, 4
			);
	}
	return offset;
});


// DECODER

var _Bytes_decode = F2(function(decoder, bytes)
{
	try {
		return $selm$core$Maybe$Just(A2(decoder, bytes, 0).b);
	} catch(e) {
		return $selm$core$Maybe$Nothing;
	}
});

var _Bytes_read_i8  = F2(function(      bytes, offset) { return _Utils_Tuple2(offset + 1, bytes.getInt8(offset)); });
var _Bytes_read_i16 = F3(function(isLE, bytes, offset) { return _Utils_Tuple2(offset + 2, bytes.getInt16(offset, isLE)); });
var _Bytes_read_i32 = F3(function(isLE, bytes, offset) { return _Utils_Tuple2(offset + 4, bytes.getInt32(offset, isLE)); });
var _Bytes_read_u8  = F2(function(      bytes, offset) { return _Utils_Tuple2(offset + 1, bytes.getUint8(offset)); });
var _Bytes_read_u16 = F3(function(isLE, bytes, offset) { return _Utils_Tuple2(offset + 2, bytes.getUint16(offset, isLE)); });
var _Bytes_read_u32 = F3(function(isLE, bytes, offset) { return _Utils_Tuple2(offset + 4, bytes.getUint32(offset, isLE)); });
var _Bytes_read_f32 = F3(function(isLE, bytes, offset) { return _Utils_Tuple2(offset + 4, bytes.getFloat32(offset, isLE)); });
var _Bytes_read_f64 = F3(function(isLE, bytes, offset) { return _Utils_Tuple2(offset + 8, bytes.getFloat64(offset, isLE)); });

var _Bytes_read_bytes = F3(function(len, bytes, offset)
{
	return _Utils_Tuple2(offset + len, new DataView(bytes.buffer, bytes.byteOffset + offset, len));
});

var _Bytes_read_string = F3(function(len, bytes, offset)
{
	var string = '';
	var end = offset + len;
	for (; offset < end;)
	{
		var byte = bytes.getUint8(offset++);
		string +=
			(byte < 128)
				? String.fromCharCode(byte)
				:
			((byte & 0xE0 /* 0b11100000 */) === 0xC0 /* 0b11000000 */)
				? String.fromCharCode((byte & 0x1F /* 0b00011111 */) << 6 | bytes.getUint8(offset++) & 0x3F /* 0b00111111 */)
				:
			((byte & 0xF0 /* 0b11110000 */) === 0xE0 /* 0b11100000 */)
				? String.fromCharCode(
					(byte & 0xF /* 0b00001111 */) << 12
					| (bytes.getUint8(offset++) & 0x3F /* 0b00111111 */) << 6
					| bytes.getUint8(offset++) & 0x3F /* 0b00111111 */
				)
				:
				(byte =
					((byte & 0x7 /* 0b00000111 */) << 18
						| (bytes.getUint8(offset++) & 0x3F /* 0b00111111 */) << 12
						| (bytes.getUint8(offset++) & 0x3F /* 0b00111111 */) << 6
						| bytes.getUint8(offset++) & 0x3F /* 0b00111111 */
					) - 0x10000
				, String.fromCharCode(Math.floor(byte / 0x400) + 0xD800, byte % 0x400 + 0xDC00)
				);
	}
	return _Utils_Tuple2(offset, string);
});

var _Bytes_decodeFailure = F2(function() { throw 0; });


// BINARY PATTERNS
//
// Offsets are in bits so segments like `flag:1` can sit mid-byte. Bits are
// read most-significant first, matching Erlang bitstring semantics.

var _Bytes_matchMaxBits = 53;

function _Bytes_matchIsLE(endian)
{
	return endian === 1 || (endian === 2 && new Uint8Array(new Uint32Array([1]).buffer)[0] === 1);
}

function _Bytes_matchFits(bytes, offset, bits)
{
	return offset >= 0 && bits >= 0 && offset + bits <= bytes.byteLength * 8;
}

function _Bytes_matchBits(bytes, offset, bits)
{
	var value = 0;
	while (bits > 0)
	{
		var inByte = offset % 8;
		var available = 8 - inByte;
		var take = available < bits ? available : bits;
		var chunk = (bytes.getUint8((offset - inByte) / 8) >>> (available - take)) & ((1 << take) - 1);
		value = value * (1 << take) + chunk;
		offset += take;
		bits -= take;
	}
	return value;
}

function _Bytes_matchUnsigned(bits, endian, offset, bytes)
{
	if (bits > _Bytes_matchMaxBits || !_Bytes_matchFits(bytes, offset, bits))
	{
		return null;
	}
	var isLE = _Bytes_matchIsLE(endian);
	if (isLE && bits % 8 !== 0)
	{
		return null;
	}
	if (offset % 8 === 0)
	{
		var at = offset / 8;
		switch (bits)
		{
			case 8: return bytes.getUint8(at);
			case 16: return bytes.getUint16(at, isLE);
			case 32: return bytes.getUint32(at, isLE);
		}
	}
	if (!isLE)
	{
		return _Bytes_matchBits(bytes, offset, bits);
	}
	for (var value = 0, scale = 1, i = 0; i < bits / 8; i++, scale *= 256)
	{
		value += _Bytes_matchBits(bytes, offset + i * 8, 8) * scale;
	}
	return value;
}

var _Bytes_matchUint = F4(function(bits, endian, offset, bytes)
{
	var value = _Bytes_matchUnsigned(bits, endian, offset, bytes);
	return value === null
		? $selm$core$Maybe$Nothing
		: $selm$core$Maybe$Just(_Utils_Tuple2(value, offset + bits));
});

var _Bytes_matchSint = F4(function(bits, endian, offset, bytes)
{
	var value = _Bytes_matchUnsigned(bits, endian, offset, bytes);
	if (value === null)
	{
		return $selm$core$Maybe$Nothing;
	}
	var range = Math.pow(2, bits);
	return $selm$core$Maybe$Just(_Utils_Tuple2(bits > 0 && value >= range / 2 ? value - range : value, offset + bits));
});

function _Bytes_matchCopy(bytes, offset, len)
{
	if (offset % 8 === 0)
	{
		return new DataView(bytes.buffer, bytes.byteOffset + offset / 8, len);
	}
	var copy = new DataView(new ArrayBuffer(len));
	for (var i = 0; i < len; i++)
	{
		copy.setUint8(i, _Bytes_matchBits(bytes, offset + i * 8, 8));
	}
	return copy;
}

var _Bytes_matchFloat = F4(function(bits, endian, offset, bytes)
{
	if ((bits !== 32 && bits !== 64) || !_Bytes_matchFits(bytes, offset, bits))
	{
		return $selm$core$Maybe$Nothing;
	}
	var view = _Bytes_matchCopy(bytes, offset, bits / 8);
	var isLE = _Bytes_matchIsLE(endian);
	var value = bits === 32 ? view.getFloat32(0, isLE) : view.getFloat64(0, isLE);
	return isFinite(value)
		? $selm$core$Maybe$Just(_Utils_Tuple2(value, offset + bits))
		: $selm$core$Maybe$Nothing;
});

var _Bytes_matchSlice = F3(function(len, offset, bytes)
{
	return _Bytes_matchFits(bytes, offset, len * 8)
		? $selm$core$Maybe$Just(_Utils_Tuple2(_Bytes_matchCopy(bytes, offset, len), offset + len * 8))
		: $selm$core$Maybe$Nothing;
});

var _Bytes_matchRest = F2(function(offset, bytes)
{
	return offset % 8 === 0 && _Bytes_matchFits(bytes, offset, 0)
		? $selm$core$Maybe$Just(_Bytes_matchCopy(bytes, offset, bytes.byteLength - offset / 8))
		: $selm$core$Maybe$Nothing;
});

var _Bytes_matchLiteral = F3(function(string, offset, bytes)
{
	var expected = new DataView(new ArrayBuffer(_Bytes_getStringWidth(string)));
	A3(_Bytes_write_string, expected, 0, string);
	var len = expected.byteLength;
	if (!_Bytes_matchFits(bytes, offset, len * 8))
	{
		return $selm$core$Maybe$Nothing;
	}
	for (var i = 0; i < len; i++)
	{
		if (_Bytes_matchBits(bytes, offset + i * 8, 8) !== expected.getUint8(i))
		{
			return $selm$core$Maybe$Nothing;
		}
	}
	return $selm$core$Maybe$Just(offset + len * 8);
});

var _Bytes_matchAtEnd = F2(function(offset, bytes)
{
	return offset === bytes.byteLength * 8;
});
var $selm$core$List$cons = _List_cons;
var $selm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === 'RBEmpty_elm_builtin') {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($selm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $selm$core$Dict$keys = function (dict) {
	return A3(
		$selm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($selm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $selm$core$Set$toList = function (_v0) {
	var dict = _v0.a;
	return $selm$core$Dict$keys(dict);
};
var $selm$core$Dict$toList = function (dict) {
	return A3(
		$selm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$selm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $selm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $selm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (node.$ === 'SubTree') {
					var subTree = node.a;
					return A3($selm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($selm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$selm$core$Elm$JsArray$foldr,
			helper,
			A3($selm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $selm$core$Array$toList = function (array) {
	return A3($selm$core$Array$foldr, $selm$core$List$cons, _List_Nil, array);
};
var $selm$core$Basics$EQ = {$: 'EQ'};
var $selm$core$Basics$GT = {$: 'GT'};
var $selm$core$Basics$LT = {$: 'LT'};
var $selm$core$Maybe$Just = function (a) {
	return {$: 'Just', a: a};
};
var $selm$core$Maybe$Nothing = {$: 'Nothing'};
var $selm$core$Result$Ok = function (a) {
	return {$: 'Ok', a: a};
};
var $selm$core$Result$Err = function (a) {
	return {$: 'Err', a: a};
};
var $selm$core$Basics$True = {$: 'True'};
var $selm$core$Basics$False = {$: 'False'};
var $selm$core$Result$isOk = function (result) {
	if (result.$ === 'Ok') {
		return true;
	} else {
		return false;
	}
};
var $selm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 'Field', a: a, b: b};
	});
var $selm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 'Index', a: a, b: b};
	});
var $selm$json$Json$Decode$OneOf = function (a) {
	return {$: 'OneOf', a: a};
};
var $selm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 'Failure', a: a, b: b};
	});
var $selm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $selm$core$List$reverse = function (list) {
	return A3($selm$core$List$foldl, $selm$core$List$cons, _List_Nil, list);
};
var $selm$core$Basics$le = _Utils_le;
var $selm$core$Basics$sub = _Basics_sub;
var $selm$core$Elm$JsArray$empty = _JsArray_empty;
var $selm$core$Basics$ceiling = _Basics_ceiling;
var $selm$core$Basics$fdiv = _Basics_fdiv;
var $selm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $selm$core$Basics$toFloat = _Basics_toFloat;
var $selm$core$Array$branchFactor = 32;
var $selm$core$Array$shiftStep = $selm$core$Basics$ceiling(
	A2($selm$core$Basics$logBase, 2, $selm$core$Array$branchFactor));
var $selm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 'Array_elm_builtin', a: a, b: b, c: c, d: d};
	});
var $selm$core$Array$empty = A4($selm$core$Array$Array_elm_builtin, 0, $selm$core$Array$shiftStep, $selm$core$Elm$JsArray$empty, $selm$core$Elm$JsArray$empty);
var $selm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $selm$core$Basics$remainderBy = _Basics_remainderBy;
var $selm$core$Basics$lt = _Utils_lt;
var $selm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $selm$core$Array$Leaf = function (a) {
	return {$: 'Leaf', a: a};
};
var $selm$core$Basics$idiv = _Basics_idiv;
var $selm$core$Basics$eq = _Utils_equal;
var $selm$core$Basics$add = _Basics_add;
var $selm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $selm$core$Basics$gt = _Utils_gt;
var $selm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $selm$core$Basics$mul = _Basics_mul;
var $selm$core$Basics$floor = _Basics_floor;
var $selm$core$Elm$JsArray$length = _JsArray_length;
var $selm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $selm$core$Array$SubTree = function (a) {
	return {$: 'SubTree', a: a};
};
var $selm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $selm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($selm$core$Elm$JsArray$initializeFromList, $selm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$selm$core$List$cons,
				$selm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $selm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $selm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $selm$core$Basics$ceiling(nodeListSize / $selm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($selm$core$Elm$JsArray$initializeFromList, $selm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($selm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $selm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.nodeListSize) {
			return A4(
				$selm$core$Array$Array_elm_builtin,
				$selm$core$Elm$JsArray$length(builder.tail),
				$selm$core$Array$shiftStep,
				$selm$core$Elm$JsArray$empty,
				builder.tail);
		} else {
			var correctNodeList = reverseNodeList ? $selm$core$List$reverse(builder.nodeList) : builder.nodeList;
			var treeLen = builder.nodeListSize * $selm$core$Array$branchFactor;
			var depth = $selm$core$Basics$floor(
				A2($selm$core$Basics$logBase, $selm$core$Array$branchFactor, treeLen - 1));
			var tree = A2($selm$core$Array$treeFromBuilder, correctNodeList, builder.nodeListSize);
			return A4(
				$selm$core$Array$Array_elm_builtin,
				$selm$core$Elm$JsArray$length(builder.tail) + treeLen,
				A2($selm$core$Basics$max, 5, depth * $selm$core$Array$shiftStep),
				tree,
				builder.tail);
		}
	});
var $selm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$selm$core$Array$builderToArray,
					false,
					{tail: tail, nodeList: nodeList, nodeListSize: (len / $selm$core$Array$branchFactor) | 0});
			} else {
				var leaf = $selm$core$Array$Leaf(
					A3($selm$core$Elm$JsArray$initialize, $selm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $selm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($selm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $selm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $selm$core$Array$empty;
		} else {
			var tailLen = A2($selm$core$Basics$remainderBy, $selm$core$Array$branchFactor, len);
			var initialFromIndex = (len - tailLen) - $selm$core$Array$branchFactor;
			var tail = A3($selm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			return A5($selm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $selm$core$String$all = _String_all;
var $selm$core$Basics$and = _Basics_and;
var $selm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $selm$core$Basics$append = _Utils_append;
var $selm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $selm$json$Json$Decode$indent = function (str) {
	return A2(
		$selm$core$String$join,
		'\u000A    ',
		A2($selm$core$String$split, '\u000A', str));
};
var $selm$core$List$length = function (xs) {
	return A3(
		$selm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $selm$core$String$uncons = _String_uncons;
var $selm$core$String$fromInt = _String_fromNumber;
var $selm$core$Basics$or = _Basics_or;
var $selm$core$Char$toCode = _Char_toCode;
var $selm$core$Char$isLower = function (_char) {
	var code = $selm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $selm$core$Char$isUpper = function (_char) {
	var code = $selm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $selm$core$Char$isAlpha = function (_char) {
	return $selm$core$Char$isLower(_char) || $selm$core$Char$isUpper(_char);
};
var $selm$core$List$map2 = _List_map2;
var $selm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($selm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $selm$core$List$range = F2(
	function (lo, hi) {
		return A3($selm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $selm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$selm$core$List$map2,
			f,
			A2(
				$selm$core$List$range,
				0,
				$selm$core$List$length(xs) - 1),
			xs);
	});
var $selm$core$Char$isDigit = function (_char) {
	var code = $selm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $selm$core$Char$isAlphaNum = function (_char) {
	return $selm$core$Char$isLower(_char) || ($selm$core$Char$isUpper(_char) || $selm$core$Char$isDigit(_char));
};
var $selm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\u000A\u000A(' + ($selm$core$String$fromInt(i + 1) + (') ' + $selm$json$Json$Decode$indent(
			$selm$json$Json$Decode$errorToString(error))));
	});
var $selm$json$Json$Decode$errorToString = function (error) {
	return A2($selm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $selm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 'Field':
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $selm$core$String$uncons(f);
						if (_v1.$ === 'Nothing') {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $selm$core$Char$isAlpha(_char) && A2($selm$core$String$all, $selm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\u0027' + (f + '\u0027]'));
					var $temp$error = err,
						$temp$context = A2($selm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 'Index':
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($selm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($selm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 'OneOf':
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$selm$core$String$join,
									'',
									$selm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$selm$core$String$join,
										'',
										$selm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($selm$core$String$fromInt(
								$selm$core$List$length(errors)) + ' ways:'));
							return A2(
								$selm$core$String$join,
								'\u000A\u000A',
								A2(
									$selm$core$List$cons,
									introduction,
									A2($selm$core$List$indexedMap, $selm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\u000A\u000A';
						} else {
							return 'Problem with the value at json' + (A2(
								$selm$core$String$join,
								'',
								$selm$core$List$reverse(context)) + ':\u000A\u000A    ');
						}
					}();
					return introduction + ($selm$json$Json$Decode$indent(
						A2($selm$json$Json$Encode$encode, 4, json)) + ('\u000A\u000A' + msg));
			}
		}
	});
var $selm$json$Json$Encode$encode = _Json_encode;
var $selm$json$Json$Decode$succeed = _Json_succeed;
var $selm$json$Json$Decode$decodeString = _Json_runOnString;
var $selm$server$Supervisor$add = _Server_supervisorAdd;
var $selm$server$Supervisor$new = _Server_supervisorNew;
var $selm$core$Platform$Cmd$batch = _Platform_batch;
var $selm$core$Platform$Cmd$none = $selm$core$Platform$Cmd$batch(_List_Nil);
var $author$project$Main$init = function (_v0) {
	return _Utils_Tuple2(
		{},
		$selm$core$Platform$Cmd$none);
};
var $author$project$CommentBox$List = F2(
	function (a, b) {
		return {$: 'List', a: a, b: b};
	});
var $selm$fetch$Fetch$path = _Fetch_path;
var $selm$server$Server$path = $selm$fetch$Fetch$path;
var $selm$server$Server$text = _Server_text;
var $selm$fetch$Fetch$GET = {$: 'GET'};
var $selm$fetch$Fetch$PUT = {$: 'PUT'};
var $selm$fetch$Fetch$HEAD = {$: 'HEAD'};
var $selm$fetch$Fetch$POST = {$: 'POST'};
var $selm$fetch$Fetch$OTHER = {$: 'OTHER'};
var $selm$fetch$Fetch$PATCH = {$: 'PATCH'};
var $selm$fetch$Fetch$DELETE = {$: 'DELETE'};
var $selm$fetch$Fetch$OPTIONS = {$: 'OPTIONS'};
var $selm$fetch$Fetch$rawMethod = _Fetch_method;
var $selm$fetch$Fetch$method = function (req) {
	var _v0 = $selm$fetch$Fetch$rawMethod(req);
	switch (_v0) {
		case 'GET':
			return $selm$fetch$Fetch$GET;
		case 'POST':
			return $selm$fetch$Fetch$POST;
		case 'PUT':
			return $selm$fetch$Fetch$PUT;
		case 'PATCH':
			return $selm$fetch$Fetch$PATCH;
		case 'DELETE':
			return $selm$fetch$Fetch$DELETE;
		case 'HEAD':
			return $selm$fetch$Fetch$HEAD;
		case 'OPTIONS':
			return $selm$fetch$Fetch$OPTIONS;
		default:
			return $selm$fetch$Fetch$OTHER;
	}
};
var $selm$server$Server$callMap = _Server_callMap;
var $selm$json$Json$Decode$int = _Json_decodeInt;
var $selm$json$Json$Encode$int = _Json_wrap;
var $selm$json$Json$Decode$string = _Json_decodeString;
var $selm$json$Json$Encode$string = _Json_wrap;
var $selm$server$Server$durable = _Server_durable;
var $selm$server$Server$newName = _Server_newName;
var $author$project$CommentBox$mailbox = $selm$server$Server$newName('comments');
var $selm$server$Server$Continue = F2(
	function (a, b) {
		return {$: 'Continue', a: a, b: b};
	});
var $author$project$CommentBox$onAlarm = function (nextId) {
	return A2($selm$server$Server$Continue, nextId, $selm$core$Maybe$Nothing);
};
var $author$project$Comments$seq = F2(
	function (_v0, value) {
		return value;
	});
var $selm$server$Database$Sql$exec = _Server_sqlExec;
var $author$project$Comments$ddl = '\u000ACREATE TABLE IF NOT EXISTS comments (\u000A  id INTEGER NOT NULL PRIMARY KEY,\u000A  article_id VARCHAR NOT NULL,\u000A  author VARCHAR NOT NULL,\u000A  body VARCHAR NOT NULL,\u000A  client_hash VARCHAR NOT NULL,\u000A  created_at DATETIME NOT NULL DEFAULT (datetime(\u0027now\u0027))\u000A)\u000A';
var $selm$server$Database$Sql$migrate = _Server_sqlMigrate;
var $author$project$Comments$ensure = function (_v0) {
	return A2($selm$server$Database$Sql$migrate, 1, $author$project$Comments$ddl);
};
var $author$project$Comments$add = F5(
	function (id, articleId, author, body, clientHash) {
		return A2(
			$author$project$Comments$seq,
			$author$project$Comments$ensure(_Utils_Tuple0),
			$selm$core$Result$Ok(
				A2(
					$selm$server$Database$Sql$exec,
					'INSERT INTO comments (id, article_id, author, body, client_hash) VALUES (?, ?, ?, ?, ?)',
					_List_fromArray(
						[
							$selm$json$Json$Encode$int(id),
							$selm$json$Json$Encode$string(articleId),
							$selm$json$Json$Encode$string(author),
							$selm$json$Json$Encode$string(body),
							$selm$json$Json$Encode$string(clientHash)
						]))));
	});
var $selm$server$Server$Crash = {$: 'Crash'};
var $selm$server$Server$reply = F3(
	function (model, _v0, value) {
		return A2(
			$selm$server$Server$Continue,
			model,
			$selm$core$Maybe$Just(value));
	});
var $selm$server$Database$Rows$map = _Server_rowsMap;
var $selm$server$Database$Transaction$map = _Server_txMap;
var $selm$server$Database$Table$access = _Server_tableAccess;
var $selm$server$Database$Rows$filter = _Server_rowsFilter;
var $selm$server$Database$Rows$toList = _Server_rowsToList;
var $selm$server$Database$Table$tableNamed = _Server_tableNamed;
var $selm$server$Database$Security$unrestricted = _Server_securityUnrestricted;
var $author$project$Comments$comments = A2(
	$selm$server$Database$Table$tableNamed,
	'comments',
	{
		indexes: _List_Nil,
		primary: function ($) {
			return $.id;
		},
		security: $selm$server$Database$Security$unrestricted,
		constraints: _List_Nil
	});
var $selm$server$Database$Rows$selectAll = _Server_rowsSelectAll;
var $author$project$Comments$formatLine = function (comment) {
	return $selm$core$String$fromInt(comment.id) + ('\u0009' + (comment.author + ('\u0009' + (comment.created_at + ('\u0009' + comment.body)))));
};
var $selm$server$Database$Rows$orderByDesc = _Server_rowsOrderByDesc;
var $selm$server$Database$Repo$transaction = _Server_repoTransaction;
var $selm$server$Database$Security$Unrestricted = {$: 'Unrestricted'};
var $author$project$Comments$listLines = function (articleId) {
	return A2(
		$author$project$Comments$seq,
		$author$project$Comments$ensure(_Utils_Tuple0),
		$selm$server$Database$Repo$transaction(
			A2(
				$selm$server$Database$Transaction$map,
				$selm$server$Database$Rows$toList,
				$selm$server$Database$Rows$selectAll(
					A2(
						$selm$server$Database$Rows$map,
						$author$project$Comments$formatLine,
						A2(
							$selm$server$Database$Rows$orderByDesc,
							function ($) {
								return $.created_at;
							},
							A2(
								$selm$server$Database$Rows$filter,
								function (c) {
									return _Utils_eq(c.article_id, articleId);
								},
								A2($selm$server$Database$Table$access, $author$project$Comments$comments, $selm$server$Database$Security$Unrestricted))))))));
};
var $selm$json$Json$Decode$field = _Json_decodeField;
var $selm$server$Database$Sql$query = _Server_sqlQuery;
var $selm$json$Json$Decode$decodeValue = _Json_run;
var $author$project$Comments$recentCount = F2(
	function (articleId, clientHash) {
		var rows = A2(
			$selm$server$Database$Sql$query,
			'SELECT COUNT(*) AS n FROM comments WHERE article_id = ? AND client_hash = ? AND created_at > datetime(\u0027now\u0027, \u0027-1 hour\u0027)',
			_List_fromArray(
				[
					$selm$json$Json$Encode$string(articleId),
					$selm$json$Json$Encode$string(clientHash)
				]));
		var _v0 = $author$project$Comments$ensure(_Utils_Tuple0);
		if (rows.b) {
			var row = rows.a;
			var _v2 = A2(
				$selm$json$Json$Decode$decodeValue,
				A2($selm$json$Json$Decode$field, 'n', $selm$json$Json$Decode$int),
				row);
			if (_v2.$ === 'Ok') {
				var n = _v2.a;
				return $selm$core$Result$Ok(n);
			} else {
				var err = _v2.a;
				return $selm$core$Result$Err(
					$selm$json$Json$Decode$errorToString(err));
			}
		} else {
			return $selm$core$Result$Ok(0);
		}
	});
var $author$project$CommentBox$onMessage = F2(
	function (msg, nextId) {
		if (msg.$ === 'Add') {
			var articleId = msg.a;
			var author = msg.b;
			var body = msg.c;
			var clientHash = msg.d;
			var reply = msg.e;
			var _v1 = A2($author$project$Comments$recentCount, articleId, clientHash);
			if (_v1.$ === 'Ok') {
				var count = _v1.a;
				if (count > 0) {
					return A3($selm$server$Server$reply, nextId, reply, 'rate_limited');
				} else {
					var _v2 = A5($author$project$Comments$add, nextId, articleId, author, body, clientHash);
					if (_v2.$ === 'Ok') {
						return A3(
							$selm$server$Server$reply,
							nextId + 1,
							reply,
							'created:' + $selm$core$String$fromInt(nextId));
					} else {
						return $selm$server$Server$Crash;
					}
				}
			} else {
				return $selm$server$Server$Crash;
			}
		} else {
			var articleId = msg.a;
			var reply = msg.b;
			var _v3 = $author$project$Comments$listLines(articleId);
			if (_v3.$ === 'Ok') {
				var lines = _v3.a;
				return A3(
					$selm$server$Server$reply,
					nextId,
					reply,
					A2($selm$core$String$join, '\u000A', lines));
			} else {
				return $selm$server$Server$Crash;
			}
		}
	});
var $selm$server$Server$rejectMigrate = F2(
	function (from, _v0) {
		return $selm$core$Result$Err(
			'unsupported schema version ' + $selm$core$String$fromInt(from));
	});
var $author$project$CommentBox$Add = F5(
	function (a, b, c, d, e) {
		return {$: 'Add', a: a, b: b, c: c, d: d, e: e};
	});
var $selm$json$Json$Decode$fail = _Json_fail;
var $selm$json$Json$Decode$map2 = _Json_map2;
var $selm$json$Json$Decode$map5 = _Json_map5;
var $selm$json$Json$Decode$andThen = _Json_andThen;
var $selm$server$Server$replySubject = A2(
	$selm$json$Json$Decode$andThen,
	function (_v0) {
		return $selm$json$Json$Decode$succeed(
			_Server_ambientReply(_Utils_Tuple0));
	},
	$selm$json$Json$Decode$succeed(_Utils_Tuple0));
var $author$project$CommentBox$__selmDurable0_decodeMsg = A2(
	$selm$json$Json$Decode$andThen,
	function (tag) {
		switch (tag) {
			case 'Add':
				return A6(
					$selm$json$Json$Decode$map5,
					$author$project$CommentBox$Add,
					A2($selm$json$Json$Decode$field, 'a0', $selm$json$Json$Decode$string),
					A2($selm$json$Json$Decode$field, 'a1', $selm$json$Json$Decode$string),
					A2($selm$json$Json$Decode$field, 'a2', $selm$json$Json$Decode$string),
					A2($selm$json$Json$Decode$field, 'a3', $selm$json$Json$Decode$string),
					$selm$server$Server$replySubject);
			case 'List':
				return A3(
					$selm$json$Json$Decode$map2,
					$author$project$CommentBox$List,
					A2($selm$json$Json$Decode$field, 'a0', $selm$json$Json$Decode$string),
					$selm$server$Server$replySubject);
			default:
				return $selm$json$Json$Decode$fail('unknown msg: ' + tag);
		}
	},
	A2($selm$json$Json$Decode$field, 'tag', $selm$json$Json$Decode$string));
var $selm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$selm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(_Utils_Tuple0),
			pairs));
};
var $author$project$CommentBox$__selmDurable0_encodeMsg = function (value) {
	if (value.$ === 'Add') {
		var a0 = value.a;
		var a1 = value.b;
		var a2 = value.c;
		var a3 = value.d;
		return $selm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'tag',
					$selm$json$Json$Encode$string('Add')),
					_Utils_Tuple2(
					'a0',
					$selm$json$Json$Encode$string(a0)),
					_Utils_Tuple2(
					'a1',
					$selm$json$Json$Encode$string(a1)),
					_Utils_Tuple2(
					'a2',
					$selm$json$Json$Encode$string(a2)),
					_Utils_Tuple2(
					'a3',
					$selm$json$Json$Encode$string(a3))
				]));
	} else {
		var a0 = value.a;
		return $selm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'tag',
					$selm$json$Json$Encode$string('List')),
					_Utils_Tuple2(
					'a0',
					$selm$json$Json$Encode$string(a0))
				]));
	}
};
var $author$project$CommentBox$worker = $selm$server$Server$durable(
	{
		init: function (_v0) {
			return 1;
		},
		name: $author$project$CommentBox$mailbox,
		migrate: $selm$server$Server$rejectMigrate,
		onAlarm: $author$project$CommentBox$onAlarm,
		decodeMsg: $author$project$CommentBox$__selmDurable0_decodeMsg,
		encodeMsg: $author$project$CommentBox$__selmDurable0_encodeMsg,
		onMessage: $author$project$CommentBox$onMessage,
		decodeModel: $selm$json$Json$Decode$int,
		decodeReply: $selm$json$Json$Decode$string,
		encodeModel: $selm$json$Json$Encode$int,
		encodeReply: $selm$json$Json$Encode$string
	});
var $author$project$CommentBox$subject = $author$project$CommentBox$worker.subject;
var $selm$core$Basics$not = _Basics_not;
var $selm$core$String$length = _String_length;
var $selm$core$String$isEmpty = function (string) {
	return string === '';
};
var $selm$fetch$Fetch$bodyText = _Fetch_bodyText;
var $selm$server$Server$bodyText = $selm$fetch$Fetch$bodyText;
var $selm$server$Server$Env$get = _Server_envGet;
var $selm$hash$Hash$toHex = _Hash_toHex;
var $selm$bytes$Bytes$LE = {$: 'LE'};
var $selm$bytes$Bytes$Encode$write = F3(
	function (builder, mb, offset) {
		switch (builder.$) {
			case 'I8':
				var n = builder.a;
				return A3(_Bytes_write_i8, mb, offset, n);
			case 'I16':
				var e = builder.a;
				var n = builder.b;
				return A4(
					_Bytes_write_i16,
					mb,
					offset,
					n,
					_Utils_eq(e, $selm$bytes$Bytes$LE));
			case 'I32':
				var e = builder.a;
				var n = builder.b;
				return A4(
					_Bytes_write_i32,
					mb,
					offset,
					n,
					_Utils_eq(e, $selm$bytes$Bytes$LE));
			case 'U8':
				var n = builder.a;
				return A3(_Bytes_write_u8, mb, offset, n);
			case 'U16':
				var e = builder.a;
				var n = builder.b;
				return A4(
					_Bytes_write_u16,
					mb,
					offset,
					n,
					_Utils_eq(e, $selm$bytes$Bytes$LE));
			case 'U32':
				var e = builder.a;
				var n = builder.b;
				return A4(
					_Bytes_write_u32,
					mb,
					offset,
					n,
					_Utils_eq(e, $selm$bytes$Bytes$LE));
			case 'F32':
				var e = builder.a;
				var n = builder.b;
				return A4(
					_Bytes_write_f32,
					mb,
					offset,
					n,
					_Utils_eq(e, $selm$bytes$Bytes$LE));
			case 'F64':
				var e = builder.a;
				var n = builder.b;
				return A4(
					_Bytes_write_f64,
					mb,
					offset,
					n,
					_Utils_eq(e, $selm$bytes$Bytes$LE));
			case 'Seq':
				var bs = builder.b;
				return A3($selm$bytes$Bytes$Encode$writeSequence, bs, mb, offset);
			case 'Utf8':
				var s = builder.b;
				return A3(_Bytes_write_string, mb, offset, s);
			default:
				var bs = builder.a;
				return A3(_Bytes_write_bytes, mb, offset, bs);
		}
	});
var $selm$bytes$Bytes$Encode$writeSequence = F3(
	function (builders, mb, offset) {
		writeSequence:
		while (true) {
			if (!builders.b) {
				return offset;
			} else {
				var b = builders.a;
				var bs = builders.b;
				var $temp$builders = bs,
					$temp$mb = mb,
					$temp$offset = A3($selm$bytes$Bytes$Encode$write, b, mb, offset);
				builders = $temp$builders;
				mb = $temp$mb;
				offset = $temp$offset;
				continue writeSequence;
			}
		}
	});
var $selm$bytes$Bytes$Encode$getWidth = function (builder) {
	switch (builder.$) {
		case 'I8':
			return 1;
		case 'I16':
			return 2;
		case 'I32':
			return 4;
		case 'U8':
			return 1;
		case 'U16':
			return 2;
		case 'U32':
			return 4;
		case 'F32':
			return 4;
		case 'F64':
			return 8;
		case 'Seq':
			var w = builder.a;
			return w;
		case 'Utf8':
			var w = builder.a;
			return w;
		default:
			var bs = builder.a;
			return _Bytes_width(bs);
	}
};
var $selm$bytes$Bytes$Encode$encode = _Bytes_encode;
var $selm$hash$Hash$sha256 = _Hash_sha256;
var $selm$bytes$Bytes$Encode$Utf8 = F2(
	function (a, b) {
		return {$: 'Utf8', a: a, b: b};
	});
var $selm$bytes$Bytes$Encode$string = function (str) {
	return A2(
		$selm$bytes$Bytes$Encode$Utf8,
		_Bytes_getStringWidth(str),
		str);
};
var $selm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $selm$core$Maybe$Just(x);
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $selm$core$String$trim = _String_trim;
var $selm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (maybe.$ === 'Just') {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $selm$fetch$Fetch$requestHeader = _Fetch_requestHeader;
var $selm$server$Server$requestHeader = $selm$fetch$Fetch$requestHeader;
var $author$project$Main$nonemptyOrUnknown = function (value) {
	return (value === '') ? 'unknown' : value;
};
var $author$project$Main$connectingIp = function (request) {
	var _v0 = A2($selm$server$Server$requestHeader, request, 'cf-connecting-ip');
	if (_v0.$ === 'Just') {
		var ip = _v0.a;
		return $selm$core$String$trim(ip);
	} else {
		var _v1 = A2($selm$server$Server$requestHeader, request, 'x-forwarded-for');
		if (_v1.$ === 'Just') {
			var forwarded = _v1.a;
			return $author$project$Main$nonemptyOrUnknown(
				$selm$core$String$trim(
					A2(
						$selm$core$Maybe$withDefault,
						'',
						$selm$core$List$head(
							A2($selm$core$String$split, ',', forwarded)))));
		} else {
			return 'unknown';
		}
	}
};
var $author$project$Main$hashClient = function (request) {
	var pepper = function () {
		var _v0 = $selm$server$Server$Env$get('RATE_LIMIT_PEPPER');
		if (_v0.$ === 'Just') {
			var value = _v0.a;
			return value;
		} else {
			var _v1 = $selm$server$Server$Env$get('SELM_MAILBOX_TOKEN');
			if (_v1.$ === 'Just') {
				var value = _v1.a;
				return value;
			} else {
				return 'change-me';
			}
		}
	}();
	var payload = pepper + (':' + $author$project$Main$connectingIp(request));
	return $selm$hash$Hash$toHex(
		$selm$hash$Hash$sha256(
			$selm$bytes$Bytes$Encode$encode(
				$selm$bytes$Bytes$Encode$string(payload))));
};
var $selm$core$String$startsWith = _String_startsWith;
var $author$project$Main$mapAddReply = function (msg) {
	return (msg === 'rate_limited') ? A2($selm$server$Server$text, 429, 'one comment per article per hour') : (A2($selm$core$String$startsWith, 'created:', msg) ? A2($selm$server$Server$text, 201, msg) : A2($selm$server$Server$text, 500, msg));
};
var $author$project$Main$isArticleIdChar = function (c) {
	return $selm$core$Char$isAlphaNum(c) || (_Utils_eq(
		c,
		_Utils_chr('-')) || _Utils_eq(
		c,
		_Utils_chr('_')));
};
var $author$project$Main$validArticleId = function (id) {
	return ($selm$core$String$length(id) > 0) && (($selm$core$String$length(id) <= 200) && A2($selm$core$String$all, $author$project$Main$isArticleIdChar, id));
};
var $author$project$Main$splitAuthorBody = function (raw) {
	var _v0 = A2($selm$core$String$split, '\u000A', raw);
	if (_v0.b) {
		var first = _v0.a;
		var rest = _v0.b;
		return _Utils_Tuple2(
			$selm$core$String$trim(first),
			$selm$core$String$trim(
				A2($selm$core$String$join, '\u000A', rest)));
	} else {
		return _Utils_Tuple2('', '');
	}
};
var $author$project$Main$postComment = F2(
	function (request, articleId) {
		var clientHash = $author$project$Main$hashClient(request);
		var raw = $selm$server$Server$bodyText(request);
		var _v0 = $author$project$Main$splitAuthorBody(raw);
		var author = _v0.a;
		var body = _v0.b;
		return (!$author$project$Main$validArticleId(articleId)) ? A2($selm$server$Server$text, 400, 'invalid article id') : (($selm$core$String$isEmpty(author) || $selm$core$String$isEmpty(body)) ? A2($selm$server$Server$text, 400, 'author and body required') : (($selm$core$String$length(author) > 80) ? A2($selm$server$Server$text, 400, 'author too long') : (($selm$core$String$length(body) > 4000) ? A2($selm$server$Server$text, 400, 'body too long') : A4(
			$selm$server$Server$callMap,
			$author$project$CommentBox$subject,
			5000,
			function (r) {
				return A5($author$project$CommentBox$Add, articleId, author, body, clientHash, r);
			},
			$author$project$Main$mapAddReply))));
	});
var $selm$core$String$slice = _String_slice;
var $selm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$selm$core$String$slice,
			n,
			$selm$core$String$length(string),
			string);
	});
var $author$project$Main$commentsArticleId = function (path) {
	var prefix = '/api/comments/';
	if (A2($selm$core$String$startsWith, prefix, path)) {
		var rest = $selm$core$String$trim(
			A2(
				$selm$core$Maybe$withDefault,
				'',
				$selm$core$List$head(
					A2(
						$selm$core$String$split,
						'/',
						A2(
							$selm$core$String$dropLeft,
							$selm$core$String$length(prefix),
							path)))));
		return (rest === '') ? $selm$core$Maybe$Nothing : $selm$core$Maybe$Just(rest);
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $author$project$Main$handle = function (request) {
	var path = $selm$server$Server$path(request);
	var _v0 = $author$project$Main$commentsArticleId(path);
	if (_v0.$ === 'Just') {
		var articleId = _v0.a;
		var _v1 = $selm$fetch$Fetch$method(request);
		switch (_v1.$) {
			case 'GET':
				return A4(
					$selm$server$Server$callMap,
					$author$project$CommentBox$subject,
					5000,
					function (r) {
						return A2($author$project$CommentBox$List, articleId, r);
					},
					function (msg) {
						return A2($selm$server$Server$text, 200, msg);
					});
			case 'POST':
				return A2($author$project$Main$postComment, request, articleId);
			default:
				return A2($selm$server$Server$text, 405, 'use GET or POST');
		}
	} else {
		return A2($selm$server$Server$text, 404, 'not found: ' + (path + ' (static files come from [assets] on Cloudflare)'));
	}
};
var $author$project$Main$update = F2(
	function (_v0, model) {
		return _Utils_Tuple2(model, $selm$core$Platform$Cmd$none);
	});
var $selm$server$Server$binding = _Server_binding;
var $selm$server$Supervisor$OneForOne = {$: 'OneForOne'};
var $author$project$CommentBox$supervised = $author$project$CommentBox$worker.child;
var $selm$server$Server$application = _Server_application;
var $selm$server$Server$defaultConfig = _Server_defaultConfig;
var $selm$core$Platform$Sub$batch = _Platform_batch;
var $selm$core$Platform$Sub$none = $selm$core$Platform$Sub$batch(_List_Nil);
var $author$project$Main$subscriptions = function (_v0) {
	return $selm$core$Platform$Sub$none;
};
var $author$project$Main$main = $selm$server$Server$application(
	{
		init: $author$project$Main$init,
		config: A2($selm$server$Server$binding, 'APP', $selm$server$Server$defaultConfig),
		handle: $author$project$Main$handle,
		update: $author$project$Main$update,
		supervisor: A2(
			$selm$server$Supervisor$add,
			$author$project$CommentBox$supervised,
			$selm$server$Supervisor$new($selm$server$Supervisor$OneForOne)),
		subscriptions: $author$project$Main$subscriptions
	});
scope.__selmServerObjectFetch = function(self, request) {
  return _Server_objectFetch($author$project$Main$main)(self, request);
};
scope.__selmServerObjectMailbox = function(self, kind, objectId, op, body) {
  return _Server_objectMailbox($author$project$Main$main)(self, kind, objectId, op, body);
};
scope.__selmServerObjectAlarm = function(self, alarmInfo) {
  return _Server_objectAlarm($author$project$Main$main)(self, alarmInfo);
};
scope.__selmServerObjectWebSocketMessage = function(self, ws, message) {
  return _Server_objectWebSocketMessage($author$project$Main$main)(self, ws, message);
};
scope.__selmServerObjectWebSocketClose = function(self, ws, code, reason, wasClean) {
  return _Server_objectWebSocketClose($author$project$Main$main)(self, ws, code, reason, wasClean);
};
scope.__selmServerObjectWebSocketError = function(self, ws) {
  return _Server_objectWebSocketError($author$project$Main$main)(self, ws);
};
scope.__selmServerGateFetch = function(request, env, ctx) {
  return _Server_gateFetch($author$project$Main$main)(request, env, ctx);
};
}(__selmScope));

export class SelmObject {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }
  fetch(request) {
    return __selmScope.__selmServerObjectFetch(this, request);
  }
  selmMailbox(kind, objectId, op, body) {
    return __selmScope.__selmServerObjectMailbox(this, kind, objectId, op, body);
  }
  alarm(alarmInfo) {
    return __selmScope.__selmServerObjectAlarm(this, alarmInfo);
  }
  webSocketMessage(ws, message) {
    return __selmScope.__selmServerObjectWebSocketMessage(this, ws, message);
  }
  webSocketClose(ws, code, reason, wasClean) {
    return __selmScope.__selmServerObjectWebSocketClose(this, ws, code, reason, wasClean);
  }
  webSocketError(ws) {
    return __selmScope.__selmServerObjectWebSocketError(this, ws);
  }
}

export default {
  fetch(request, env, ctx) {
    return __selmScope.__selmServerGateFetch(request, env, ctx);
  }
};

//# sourceMappingURL=app.js.map
