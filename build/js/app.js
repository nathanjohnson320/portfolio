import { DurableObject } from "cloudflare:workers";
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




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**_UNUSED/
	var node = args['node'];
	//*/
	/**/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'outerHTML' || key == 'formAction' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**_UNUSED/''//*//**/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**_UNUSED/''//*//**/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (
		(typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		||
		(Array.isArray(_Json_unwrap(value)) && _VirtualDom_RE_js_html.test(String(_Json_unwrap(value))))
	)
		? _Json_wrap(
			/**_UNUSED/''//*//**/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $selm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($selm$json$Json$Decode$map, func, handler.a)
				:
			A3($selm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$selm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		message: func(record.message),
		stopPropagation: record.stopPropagation,
		preventDefault: record.preventDefault
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $selm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$selm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $selm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.message;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.stopPropagation;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.preventDefault) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}



// SSR (Workers / Node) — walk the client VirtualDom AST into markup.
// Sync only: safe inside Fetch.handle / Server gates (same rule as Hash).
// Escape / void / doctype parity with runtime/selm_html.erl.


var _VirtualDom_ssrVoid =
{
	area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1,
	link: 1, meta: 1, param: 1, source: 1, track: 1, wbr: 1
};

var _VirtualDom_ssrPropToAttr =
{
	className: 'class',
	htmlFor: 'for',
	httpEquiv: 'http-equiv',
	acceptCharset: 'accept-charset'
};

function _VirtualDom_ssrEscapeText(string)
{
	return String(string).replace(/[&<>]/g, function(ch)
	{
		return ch === '&' ? '&amp;'
			: ch === '<' ? '&lt;'
			: '&gt;';
	});
}

function _VirtualDom_ssrEscapeAttr(string)
{
	return String(string).replace(/[&<>"]/g, function(ch)
	{
		return ch === '&' ? '&amp;'
			: ch === '<' ? '&lt;'
			: ch === '>' ? '&gt;'
			: '&quot;';
	});
}

function _VirtualDom_ssrRenderAttr(name, value)
{
	if (value === true)
	{
		return ' ' + name;
	}
	if (value === false || value == null || typeof value === 'undefined')
	{
		return '';
	}
	return ' ' + name + '="' + _VirtualDom_ssrEscapeAttr(value) + '"';
}

function _VirtualDom_ssrRenderFacts(facts)
{
	if (!facts)
	{
		return '';
	}

	var output = '';
	var styles = '';

	for (var key in facts)
	{
		var value = facts[key];

		if (key === 'a0' || key === 'a4')
		{
			continue;
		}

		if (key === 'a1')
		{
			for (var styleKey in value)
			{
				if (styles)
				{
					styles += '; ';
				}
				styles += styleKey + ': ' + value[styleKey];
			}
			continue;
		}

		if (key === 'a3')
		{
			for (var attrKey in value)
			{
				output += _VirtualDom_ssrRenderAttr(attrKey, value[attrKey]);
			}
			continue;
		}

		var attrName = _VirtualDom_ssrPropToAttr[key] || key;
		output += _VirtualDom_ssrRenderAttr(attrName, value);
	}

	if (styles)
	{
		output += ' style="' + _VirtualDom_ssrEscapeAttr(styles) + '"';
	}

	return output;
}

function _VirtualDom_ssrRender(vNode)
{
	while (vNode)
	{
		var tag = vNode.$;

		if (tag === 5)
		{
			vNode = vNode.k || (vNode.k = vNode.m());
			continue;
		}

		if (tag === 4)
		{
			vNode = vNode.k;
			continue;
		}

		if (tag === 0)
		{
			return _VirtualDom_ssrEscapeText(vNode.a);
		}

		if (tag === 3)
		{
			return '<div' + _VirtualDom_ssrRenderFacts(vNode.d) + '></div>';
		}

		if (tag === 1 || tag === 2)
		{
			var htmlTag = String(vNode.c);
			var open = '<' + htmlTag + _VirtualDom_ssrRenderFacts(vNode.d) + '>';
			if (_VirtualDom_ssrVoid[htmlTag])
			{
				return open;
			}

			var kids = vNode.e;
			var body = '';
			for (var i = 0; i < kids.length; i++)
			{
				body += _VirtualDom_ssrRender(tag === 1 ? kids[i] : kids[i].b);
			}
			return open + body + '</' + htmlTag + '>';
		}

		return '';
	}

	return '';
}

function _VirtualDom_ssrEnsureDocument(vNode)
{
	var node = vNode;
	while (node && (node.$ === 4 || node.$ === 5))
	{
		node = node.$ === 5
			? (node.k || (node.k = node.m()))
			: node.k;
	}

	if (node && (node.$ === 1 || node.$ === 2) && node.c === 'html')
	{
		return vNode;
	}

	return {
		$: 1,
		c: 'html',
		d: {},
		e: [
			{
				$: 1,
				c: 'head',
				d: {},
				e: [],
				f: undefined,
				b: 0
			},
			{
				$: 1,
				c: 'body',
				d: {},
				e: [vNode],
				f: undefined,
				b: 1 + (vNode.b || 0)
			}
		],
		f: undefined,
		b: 2 + (vNode.b || 0)
	};
}

function _VirtualDom_toString(vNode)
{
	return _VirtualDom_ssrRender(vNode);
}

function _VirtualDom_toDocument(vNode)
{
	return '<!DOCTYPE html>' + _VirtualDom_ssrRender(_VirtualDom_ssrEnsureDocument(vNode));
}



var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});




// STRINGS


var _Parser_isSubString = F5(function(smallString, offset, row, col, bigString)
{
	var smallLength = smallString.length;
	var isGood = offset + smallLength <= bigString.length;

	for (var i = 0; isGood && i < smallLength; )
	{
		var code = bigString.charCodeAt(offset);
		isGood =
			smallString[i++] === bigString[offset++]
			&& (
				code === 0x000A /* \n */
					? ( row++, col=1 )
					: ( col++, (code & 0xF800) === 0xD800 ? smallString[i++] === bigString[offset++] : 1 )
			)
	}

	return _Utils_Tuple3(isGood ? offset : -1, row, col);
});



// CHARS


var _Parser_isSubChar = F3(function(predicate, offset, string)
{
	return (
		string.length <= offset
			? -1
			:
		(string.charCodeAt(offset) & 0xF800) === 0xD800
			? (predicate(_Utils_chr(string.substr(offset, 2))) ? offset + 2 : -1)
			:
		(predicate(_Utils_chr(string[offset]))
			? ((string[offset] === '\n') ? -2 : (offset + 1))
			: -1
		)
	);
});


var _Parser_isAsciiCode = F3(function(code, offset, string)
{
	return string.charCodeAt(offset) === code;
});



// NUMBERS


var _Parser_chompBase10 = F2(function(offset, string)
{
	for (; offset < string.length; offset++)
	{
		var code = string.charCodeAt(offset);
		if (code < 0x30 || 0x39 < code)
		{
			return offset;
		}
	}
	return offset;
});


var _Parser_consumeBase = F3(function(base, offset, string)
{
	for (var total = 0; offset < string.length; offset++)
	{
		var digit = string.charCodeAt(offset) - 0x30;
		if (digit < 0 || base <= digit) break;
		total = base * total + digit;
	}
	return _Utils_Tuple2(offset, total);
});


var _Parser_consumeBase16 = F2(function(offset, string)
{
	for (var total = 0; offset < string.length; offset++)
	{
		var code = string.charCodeAt(offset);
		if (0x30 <= code && code <= 0x39)
		{
			total = 16 * total + code - 0x30;
		}
		else if (0x41 <= code && code <= 0x46)
		{
			total = 16 * total + code - 55;
		}
		else if (0x61 <= code && code <= 0x66)
		{
			total = 16 * total + code - 87;
		}
		else
		{
			break;
		}
	}
	return _Utils_Tuple2(offset, total);
});



// FIND STRING


var _Parser_findSubString = F5(function(smallString, offset, row, col, bigString)
{
	var newOffset = bigString.indexOf(smallString, offset);
	var target = newOffset < 0 ? bigString.length : newOffset + smallString.length;

	while (offset < target)
	{
		var code = bigString.charCodeAt(offset++);
		code === 0x000A /* \n */
			? ( col=1, row++ )
			: ( col++, (code & 0xF800) === 0xD800 && offset++ )
	}

	return _Utils_Tuple3(newOffset, row, col);
});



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
var $author$project$Generated$Articles$all = _List_fromArray(
	[
		{id: '2026-12-30-year-in-review', body: 'I\u0027m going to try and focus on only the work / AI related stuff, the geo-political/economic side of this year was too ridiculous.\u000A\u000A### The early part\u000A\u000AIt\u0027s hard to remember what exactly I was doing at the start of the year. I was still at stord and fumbling around with cursor + autocomplete to write test cases. No idea what exact feature or bug I was working on but it was probably somewhat interesting. LLM/AI assisted development still wasn\u0027t really a think most people either used the auto complete or copy pasted chat GPT outputs into their code. In March something changed. Every company was like \u0022ADAPT TO AI OR DIE\u0022 \u0022YOU WILL BE OBSOLETE IF YOU DON\u0027T USE AI NOW\u0022 \u0022SOFTWAERR ENGINEERING IS DEAD\u0022 blah blah blah. I took these with a grain of salt because I was still in my little auto complete island doing some feature work and bug fixes here or there. But then STORD decided to hop on the AI bandwagon with similar gusto. We had an AI hackathon, everyone started prompting, there was no turning back.\u000A\u000A### The middle\u000A\u000AOnce AI was unleashed on my company I noticed people started to disappear. Seemed like general churn but maybe a bit more nefarious. New AI metric tracking solutions were put into place, engineer output was now measure by AI. Not the actual AI usage (i mean this is tracked obv for cost) but like your effectiveness. After this system was put into place I noticed my job became exponentially less fun. Coworkers talked to each other less, claude/cursor/whatever more. The day became a metric optimization exercise instead of actual fulfilling work. People went on their summer holidays came back didn\u0027t talk at all. Repeat over and over until later in the year. I eventually got tired of being on an island with claude, there were some other very annoying executive directives that also burned me out. Just the overall vibes were off and then I got reached out to by a friend at another company and it was smaller and seemed nice so I dipped. From my friends still there it seems just as sad if not more so I think overall I made a good choice.\u000A\u000A### The end\u000A\u000AI\u0027ve only been at the job a month-ish. They use claude just as much but it\u0027s way more chill. I\u0027m not being micro-managed and micro tracked by the executives. The team actually talks in our channels and we have meetings to talk to each other and see how we\u0027re doing a few times a week. I don\u0027t know if this will last forever but it\u0027s nice for now we even get to go on a company trip which I don\u0027t think I ever did in the 5 and a half years at stord. I only met a subset of the team once for half a day during an on site at the FC. But yeah AI definitely is still very much a thing. It\u0027s interesting though, BUT it is also nice that local LLMs are starting to really catch up. I can use nemochonk 95B A7B on my mac or even the new muse 1.5 works pretty decently on the low memory systems.\u000A\u000A### The future\u000A\u000AThis is more forward thinking about 2027 and where all this will go, at least how I see it. Hopefully most of this is wrong.\u000A\u000A* **AI will continue to suck the life and joy out of everyone and everything**\u000A* All the subscription models will go away and be replaced by on-demand pricing\u000A* At least one frontier lab will shutdown due to pricing issues\u000A* IDEs will become a relic that nobody uses, intelli-J will fold or downsize\u000A* Programming languages will become less relevant, the runtimes will become more important\u000A* Certain open source communities will go dormant, others will fight to avoid AI and as a result become relics (relics like elm lang, still active not really plausible)\u000A* LocalLLMs will close gaps from frontier models down from 6 months to 3 months\u000A* I will completely automate my job with a software factory\u000A* Someone will claim they achieved super intelligence but it\u0027s snake oil\u000A\u000A\u000A', date: '2026-12-30', title: 'Year In Review', description: 'Since it\u0027s almost new year\u0027s eve and the end of the year I just wanted to look back and think about what the heck this year even was.'},
		{id: '2026-12-14-new-stuff', body: 'Started my new job this past Friday. It\u0027s my first new gig in 5+ years and the first in the era of AI. I\u0027ve had a number of interviews in the past couple years and I kind of knew in the past 8 months at least AI was drastically changing things. I didn\u0027t realize how much it was changing things though.\u000A\u000AOne thing I can say for sure is that onboarding is ten billion times easier. MCP connections to jira/confluence/github can summarize an entire company\u0027s history in like 2 minutes. I have access to literally all the information possible to get up to speed and jump into the codebase instantly.\u000A\u000AGranted, this doesn\u0027t include domain knowledge but luckily the company I moved to is in a similar space so all of the terms and processes are basically the same. Logistics doesn\u0027t really move a lot or quickly, and a lot of the companies reuse the same concepts so it\u0027s nice to have this part kind of handled. Language wise I have to brush up on golang again but it\u0027s not super crticial because LLMs are fairly decent at writing it. Would I rather write a functional language? Yeah. But languages don\u0027t really matter as much as the domain at this point, well at least not for my long term career.\u000A\u000AI\u0027d say all in all at least LLMs have improved the onboarding process. I still think they suck the soul out of my day job, but it\u0027s not so bad I guess. Just need to fill my time with more hobbies like painting.', date: '2026-12-14', title: 'New Stuff', description: 'Ramping up in the era of AI'},
		{id: '2026-12-10-end-of-the-road', body: 'So, today is my last day at STORD. I\u0027ve been here approximately 5 and a half years, seeing growth, contraction, growth cycles over and over. Hundreds of coworkers come and gone either on their own or forced, you know how that goes, but year it\u0027s been quite a ride.\u000A\u000A### Where\u0027d we start\u000A\u000AOriginally I got put on the WMS team with the whole 100 days to build a WMS directive. This worked to some levels of success. There was an extremely toxic architect who eventually left the company much to no one\u0027s dismay who lead the product and we ultimately deployed it on the timeframe we agreed to. I requested pretty shortly after to move to a different team because I couldn\u0027t stand the toxicity and ended up where I would remain for the past 5 years. It\u0027s interesting to think about though because after I moved off that team I never spoke to anyone on it again it\u0027s like each team is a completely separate universe. Thinking back this might\u0027ve been a bit of the first red flags of engineering culture, but I ultimately continued to work there because I am very interested in the logistics space and elixir and I made a couple of friends along the way that I continued to talk to even if I stopped talking to the original group.\u000A\u000A### The middle parts\u000A\u000AThe middle years were a little crazy and shaky at times. You have things like reorgs and what not at every company but I was being shuffled to whatever pod had the biggest fire to put out. Various permutations of team compositions as well I mean you had extremely well respected elixir engineerings coming in early on and then some lesser known ones shuffling in over time. Eventually it became impossible for them to hire the really well known elixir devs because they burned so many of them out and became a bit of a pariah in the industry (like go to gig city elixir and say you work here and eyes roll, even happened to me at goatmire in sweden which is nuts). In between the team shuffles I managed to make some more friends and worked on the order management side of things for a very long time. Most of the tertiary teams were laid off and got absorbed into my team and at the worst we went down to like 6 engineers from 30 or 40. But eventually the company recovered and things started to improve. I\u0027d say that time was probably my favorite just working with the small team accomplishing a ton of stuff and making the system more stable. The guys on that team and the PM will probably be people I talk to forever like we still play overwatch and stuff sometimes. But then the hiring sprees and AI dumptruck came in and pretty much ruined everything.\u000A\u000A\u000A### The end\u000A\u000AWhen I say the end I\u0027m thinking about when I realized I wasn\u0027t super happy at my job anymore and turned into just kind of a zombie doing tickets and withdrawing from the team completely. It peaked in around october but probably started back in March. There was an AI hackathon and a lot of changes implemented to track engineer output. Then there was a whole security firedrill that I don\u0027t think I can talk about. These kinds of things stacked up and then couple that with my schedule getting shifted when my fiance got a new job it just burned me out. I went from doing a lot to doing the bare minimum. Stopped being interested. Stopped caring. Nobody else was making an effort to get the team to talk or engage so it was like working with a bunch of claudes. So really after this time all it took was one good offer and I was out. The company could maybe turn the culture around but I think at this point they\u0027re too AI pilled to fix it and will eventually just lay everyone off (speculation I don\u0027t know any of this for sure leave me alone).\u000A\u000A\u000AAnyways.\u000A\u000AI don\u0027t really know if any of this is useful but maybe in another 5 years I can look back and see how different (if at all) things are.\u000A', date: '2026-12-10', title: 'End of the Road', description: 'Thinking about the past 5 years of engineering on my last day at STORD'},
		{id: '2026-12-04-anti-hackathon', body: 'So my company this week held a hackathon to test out some new AI platform we built. I won\u0027t get into specifics as it\u0027s highly customized to the company but since I\u0027m on the way out of the company they put me on support for the week so I could only observe. During this time I noticed a few things.\u000A\u000A\u000A## Social Coding is Dead\u000A\u000AThis hackathon was a bunch of solo teams. We had the opportunity to work together but it seems most of the people either took the week off and did a bare minimum demo, or they worked with \u0022a team of agents\u0022 (dumbest thing I\u0027ve heard) to produce some highly abstracted slop garbage. Nobody worked together, everyone was off in their own bubble building.\u000A\u000AA little while ago I read a PR comment from Jose Valim on some elixir repo saying something similar, but AI has definitely murdered social coding. Nobody talks to each other anymore. I can kind of understand why and this company the culture has shifted to a purely output based metric guided system of maximum feature development. But it\u0027s kind of sad to see this happening outside as well in the open source communities. People are prompting and pushing up their own repos never working with anyone outside of agents. I mean I am no different I literally made my own programming language and multiple applications including this one without talking to anyone else, but I never really worked with anyone on these hobby projects besides myself before so it\u0027s not much different.\u000A\u000AI don\u0027t really know how to solve this other than starting from scratch with a team culture around a shared AI planner. Maybe I\u0027ll build a horizon workrooms knockoff with built in AI integration to help whiteboard stuff. Who knows. But I know at my current company (at least until thursday) this isn\u0027t going to change anytime soon.\u000A\u000A## Ideas are Cheap. Your Time is Not\u000A\u000AAnother thing I noticed was that because we have I think 50 or 60 people participating we now have 50ish ideas that are pursued and implemented. Some people are putting up multiple ideas during the week long hackathon. Now that people can use AI to crap out every possible idea they have in record time as a PoC with little cost, you have an overwhelming amount of paths to pursue. You really have to slow down and evaluate up front which ideas are worth going down before you waste your time reviewing things that are complete garbage.\u000A\u000AYou can do this a few different ways I always like the up front chat about ideas usually co-owned by at least one product person. Not saying engineers are bad at product but we tend to fixate on things that don\u0027t actually matter. So pulling in someone with a pure product mindset and not really engineering based tends to help guide these discussions. Then you pitch a few different high level ideas, these can be LLM assisted or whatever that\u0027s fine, and then settle on the top two that have the most business or user impact. After this go crazy with your AI workflows or whatever it can generate the plan that you then vet and put to implementation. I don\u0027t think breaking down these top level tasks into buckets engineers at this point even makes sense though you can have one engineer assigned to each thing and have them roll with it. AI is good enough at this point to do that you don\u0027t need your huge team of devs anymore those days are gone.\u000A\u000A## AI Environments Need More Thought\u000A\u000AIf your company has billions of dollars to throw at engineering, this kind of solves itself. You can leverage cloud providers to the gills, maximize your token spend, fly by the seat of your pants and not care about a thing while people yolo slop into the stratosphere. But for regular people who do not have access to billions of dollars, you need to think about how your AI pipeline really works.\u000A\u000A### 1. You cannot run in an unsanboxed environment\u000A\u000AThis is super obvious, but your LLMs cannot run outside a sandbox. Claude / Cursor (Grok Build? gross) / Opencode all kind of operate with some kind of sandbox. You have permissions for what can be executed and when. A lot of people, however, don\u0027t actually run these things themselves inside a sandbox resulting in nuked / and hours of system repair. Even more people just roll with auto mode and allow whatever happens to happen. This is not ok.\u000A\u000ASome people I\u0027ve seen mitigate this by offloading execution into isolated containers. That seems to work ok. For me, I actually find myself interacting with agents directly via ACP and specifying explictly which tools it can run. They can still be delegated inside a container, but narrow tool scoping is the only real way I\u0027ve found this stuff works.\u000A\u000A### 2. Git should be separate\u000A\u000AThis idea I got from Lars from Underjord, but his idea was to actually create a separate git remote that you push to before pushing to your main. The reason being that you can isolate the slop commits before they land on your actual remote and prevent a ton of unnecessary git operations/commits from landing. I like this idea and I actually have a couple variants of private git repositories than I can use for this. Reason I would use my own remote is because I have 3 different computers running local LLM agents on the same codebases so I would need a single sandboxed repo, combine the results, then push up to my main. There may be a different way to think about change control that I can roll with here. I\u0027ll noodle on it some more.\u000A\u000A### Vendor lockin is (~~stupid~~) bad\u000A\u000AThis one is super obvious to me but companies seem to not get it. Locking yourself into a single provider for your AI workflows is the most insane thing possible right now. Not to name names, but if your strategy is \u0022roll our entire dev cycle into cloudflare\u0022 you are going to end up with an org wide total outage someday. It is guaranteed and there is no contingency plan. You are locked in. Same with cursor/claude/whatever else. If you really want a resilient developer cycle in the end of 2026 you need multi tiered local backed LLM capabilities.\u000A\u000AI totally understand companies racking their own servers and strapping them with GLM 5+. I totally understand the crazy people like me duct taping different agents like claude/cursor/opencode together into a fully managed local fallback solution. I will not understand people who dive headfirst into one runtime/platform. That to me is just a narrowsighted solution to a problem that is incredibly easy to solve.\u000A\u000A\u000A## That\u0027s all\u000A\u000AI think that\u0027s all I have to say about this stuff. Needless to say I won\u0027t be attending any of the hackathon follow ups since I\u0027ll be gone, but I hope the people who are left maybe put some thought into what is happening culture wise at the company. Otherwise I just see 90% of the staff leaving or being termed by planned obsolesence.\u000A', date: '2026-12-04', title: 'Antihackathon', description: 'On my way out the company held a hackathon. I didn\u0027t participate. Some random thoughts I had over this week.'},
		{id: '2026-11-30-estonia', body: 'Going back to the U.S. for Thanksgiving makes me miss Estonia quite a bit and I realized I haven\u0027t really written a post anywhere about Estonia, how I ended up here etc. so I figured I\u0027d write about that for once.\u000A\u000A\u000A## Mida?\u000A\u000AFor those who don\u0027t know the what (most of the people I talk to in the U.S.), Estonia is a small country in Eastern Europe. South of Finland, East of Sweden, North of Latvia, and West of Russia. It\u0027s right on the Baltic Sea with lots of coastline. The country has very unique culture and language and very beautiful landscape with bogs and trees everywhere, not so many mountains and hills it\u0027s mostly flat but if you go to Eastern Estonia there are large cliff faces next to the sea. There\u0027s also a blend of medieval and soviet era architecture depending on where you go like Tallinn old town looks like something out of a 1300\u0027s textbook, some places in Kopli look like 1980\u0027s Soviet architecture, it\u0027s a very interesting place. They also have these wonderful cultural events like laulupidu and tantsupidu which are the song and dance festivals they sing all these wonderful songs and do traditional dances in national costumes it\u0027s a truly unique place I don\u0027t know anywhere else like it.\u000A\u000A## Miks?\u000A\u000AA lot of the times I get asked why Estonia? This one is kind of hard to explain. But back in 2017 back when crypto was in a hype loop I think when BTC first hit 10k or something I was doing some research and there were a lot of crypto companies coming out of Estonia. This lead me to find out that Estonia has more startups per capita than anywhere else in the world, it has a huge startup and tech scene basically every Estonian has a startup. They also have a digital first society so the idea is that every bureaucratic task you can do in person you should be able to do online. This includes everything from voting to renewing permits paying taxes all of this there\u0027s a cryptographic system where you sign and verify everything digitally. I thought this was super cool so when I was looking for a place to start a business of my own I thought I would do it in Estonia, then I ended up meeting my now fiance and it\u0027s pretty much become my home.\u000A\u000A## Kuidas?\u000A\u000ASo then the question I usually get is how do you actually go to Estonia. The answer is actually pretty simple at least for me I work remotely and in the tech industry. Estonia loves tech which makes a lot of the visa/police stuff a bit easier. First I got this thing called an E-Residence. This is a program where Estonia gives you an isikukood (personal id) that you can sign up for the Smart ID system (the cryptography system for signing and verifying things) and this allows you to do basic things like create your business online, sign a lease for an apartment, gym memberships, that kind of thing you can do with Smart ID. Then once I got that I went to the police and border guard and applied for the digital nomad visa which is a visa that\u0027s good for up to 1 year to \u0022try out\u0022 Estonia and see how I liked it. I ended up really liking it and then I needed to figure out something more long term because the visa is only good for the 1 year.\u000A\u000AThis part was a bit more complicated but even in Estonia it\u0027s not so bad the first thing you need is a work contract at least if you\u0027re going to get a TRP (temporary residence permit) for employement that\u0027s what you need first. With a work contract you can then sign up for a short term residence permit which is good for the time before you start the job so for me I wasn\u0027t going to start until July but my visa ended in December so I needed this short term permit to extend for the period in between there so I don\u0027t get kicked out while my TRP was being approved. Then I used the contract, went to the police, showed them the document, filled out a form and showed that to them and then they processed it in about a month or so they say 1-3 months usually but then I got my TRP and was good to go. The only part of this that was kind of upsetting is that they don\u0027t let you apply for Estonian banks with just the E-Residence, it kind of makes sense because like that would make it super easy for criminals to just pay a fee then be able to spin up Estonian bank accounts for laundering so I do get it but instead for me I just used Wise (Estonian company) for all my money stuff until I had my actual residence permit number to get a real bank account.\u000A\u000AOnce you have a TRP you can do pretty much everything else like sign up for driver\u0027s license and they even have programs for settling in Estonia like language courses and integration into society things like this. It\u0027s a very good system at least I think so, something I wish the US had for immigrants. Also this is a super pet peeve of mine but I don\u0027t really understand why people have to call themselves expats like I consider myself an immigrant I am moving to another country but the people I meet who call themselves expats always seem snobby but maybe that\u0027s just a personal issue I have with it oh well now I\u0027m rambling a bit but yeah this is the What/Why/How of Estonia from me.', date: '2026-11-30', title: 'Estonia', description: 'Mida? Miks? Kuidas?'},
		{id: '2026-11-24-offloading', body: 'Just some random shower thoughts from today, written on my emacs -nw window because I\u0027m tired of staring at cursor/claude/opencode/slop garbage all day.\u000A\u000A# What and Why\u000A\u000A> We are offloading too much cognitive effort onto LLMs and this is making the software industry as a whole worse.\u000A\u000AI am speaking mainly from the perspective of a corporate web developer. Not an academic or someone who can write code the old ways. But what I\u0027m seeing is this maximal offloading of our thoughts onto agents to do work. There is no attempt to understand what the agent is doing or why, no attempt to guide the agent in a meaningful way, there is only a maximum focus on output of features for our corporate overlords.\u000A\u000AThe effects of this are only beginning to be felt.\u000A\u000A* Features that were made 2 weeks ago where no one remembers the what or the why.\u000A* Incidents where people sit on the call waiting for claude to propose solutions instead of diving into the terminal with existing knowledge to patch.\u000A* Giving up on reviews to let agents maintain the codebase resulting in complete dependence on frontier agents to do any task\u000A\u000AThere are more of these, but these are the main ones I notice. We\u0027re so dependant on agents to perform our jobs that we are collectively forgetting how to build the systems. And when we forget how to build the systems we then have to relearn the skills to build. But someone ultimately at the end of the day **HAS** to understand the what and why of the system itself. If nobody understands the what and why, then eventually there will be a reckoning of the product itself. LLMs are not maintainable long term and the code bases they create are not maintainable long term. They have contextual limits that fundamentally prevent this. Anyone saying otherwise has no idea what they\u0027re talking about and are either new to the industry and blindly following or they are boomed out and gave up.\u000A\u000A# Get out of the Funk\u000A\u000ATo get myself out of this funk I think for the next couple weeks I am going to make a best effort to understand the selm compiler and refactor it. I\u0027m not an expert rust developer but I have done enough with it to understand the what and why. Doing random projects are the best way to get your head out of the mud with this stuff. You likely aren\u0027t going to make money off of it but that\u0027s kind of the point. It\u0027s the same reason I got into painting. I never thought I would be sharing videos on youtube and people watch them, same thing likely goes for writing software.\u000A\u000ABuild something random, do this year\u0027s advent of code by hand, become something that an AI can\u0027t replicate. And by that I mean a completely unhinged lunatic speaking gibberish. Anyways I\u0027ll show myself out\u000A', date: '2026-11-24', title: 'Offloading', description: 'Some thoughts on agents'},
		{id: '2026-11-18-kool-aid', body: '### We\u0027re outta here\u000A \u000AOfficially leaving my job at STORD after 5 years. Feels a little strange and uneasy but also somewhat relieved. My contract stated that I needed to give 30 days notice and I\u0027m stuck here for a while. There\u0027ll be a longer post at some point about that place, but for now I want to talk about drinking the koolaid for the last month I\u0027m here.\u000A\u000AWe are essentially all in on AI going forward. That means E2E AI, the robots write the code, they review the code, then usually approve and then you control the shipping to prod. There are efforts underway to fully automate the engineer pipeline by a team that doesn\u0027t really work on the actual product we are building, mostly random CF garbage, not the elixir core. Testing it out I found a ton of issues with it and that got me thinking what would it look like if I completely phoned it in and built out a system to automate my incredibly boring last month at this job.\u000A\u000A### Spin it up\u000A\u000AI wanted to build something with selm and this app was a good first candidate. There\u0027s a lot of mcp/acp/port functionality baked into the language itself and that made it really easy to spin up. My first step has always been some level of high level planning. To start, I had to think about what I really do day to day. At this point it really isn\u0027t all that much.\u000A\u000A1. I go to github and look for PRs to review\u000A2. I go to our ticket system and pull new tickets to work if there\u0027s nothing to review\u000A3. I monitor our email/log platform/chat platform for questions or issues\u000A\u000AThat\u0027s basically my job. Outside of that I really don\u0027t do anything else. Granted there can be big buckets of work inside of those like #2 especially, but mostly it\u0027s not that much.\u000A\u000ASo with that I went down the thought process of how can I turn this into an LLM powered slop fest and make my day job a point and click inbox of random tasks to delegate to agents.\u000A\u000AThe design I ended up with is like this, I\u0027ll have an inbox page that is based on a poll of ticket and github review assignments, and agent view for the currently processing agents, a flows tab which is like a high level diagram of what an agent should do based on a current direction, and then a general settings page.\u000A\u000ABy default selm gives you all the tools to do this stuff. You get the database (here I\u0027m using sqlite for local), migrations, realtime with websockets (channels), port support on the BE (like actual external shells), mcp, acp, and lots more.\u000A\u000AFirst thing I made was the inbox. That\u0027s where github notifications come in and PRs can be searched. This happens by directly sending messages to the gh CLI via a port.\u000A\u000A![port](/img/articles/2026-11-18-kool-aid/inbox.png)\u000A\u000AAfter this I added the Agents View. That\u0027s all the random agents I have running either cursor, claude, or my local LLM. My mac studio is pretty beefy so it can do some level of local stuff especially basics like handling ticket descriptions and classification. It looks like this:\u000A\u000A![agents](/img/articles/2026-11-18-kool-aid/agents.png)\u000A\u000AThen lastly the thing I needed was a way to direct the agent based on different conditions. This could be done in a single agent with a prompt but I wanted to leverage my local LLM stuff and avoid garbage token usage. Like a check if there are reviewers on the PR and flaky CI tests or failures shouldn\u0027t require a big boy agent to work. So to do that I built this UI workflow manager. You basically add steps and each step is evaluated when an agent reaches a done state. After the step it evaluates the conditions to see where to move next. I only really do two things with my day and that\u0027s why there\u0027s only two flows. Kind of sad, but oh well. \u000A\u000A![flows overview](/img/articles/2026-11-18-kool-aid/flows1.png)\u000A![flow details](/img/articles/2026-11-18-kool-aid/flows2.png)\u000A\u000A\u000A### Welcome to the software factory, the Koolaid tastes like diesel fuel\u000A\u000ANow we\u0027ve officially automated my job. I sit here and the agent does everything (lmao not really). There\u0027s still a lot of issues with this setup like the agents hallucinate and produce the wrong format between flow steps, and I don\u0027t really trust them end to end yet by giving them full control of everything so I\u0027m still in the middle clicking buttons every now and again. But I can see this turning my job into a completely obsolete and unfulfilling profession.\u000A\u000ASad times.', date: '2026-11-18', title: 'Koolaid', description: 'End of the road thoughts and general coastery'},
		{id: '2026-11-13-introducing-selm', body: 'I\u0027ve been working on this for some time and I think it has enough usable features to at least put into this blog for now. But I have an Elm flavoured language to introduce.\u000A\u000A```selm\u000Amodule Main exposing (handle, main)\u000A\u000Aimport Counter exposing (Msg)\u000Aimport Process\u000Aimport Server exposing (Request, Response)\u000Aimport Server.Route as Route exposing\u000A    ( Total\u000A    , get\u000A    , map\u000A    , methodNotAllowed\u000A    , notFound\u000A    , oneOf\u000A    , post\u000A    , s\u000A    , top\u000A    )\u000Aimport String\u000Aimport Supervisor exposing (OneForOne)\u000Aimport Ui.Counter exposing (page)\u000A\u000Amain : Program () Int Msg\u000Amain =\u000A    Server.application\u000A        { init = Counter.init\u000A        , update = Counter.update\u000A        , subscriptions = Counter.subscriptions\u000A        , handle = handle\u000A        , supervisor = Supervisor.new OneForOne\u000A        , config =\u000A            Server.defaultConfig\u000A                |> Server.httpPort 3000\u000A        }\u000A\u000Atype Route\u000A    = Home\u000A    | Increment\u000A    | Count\u000A    | Slow\u000A    | BadMethod\u000A    | Missing\u000A\u000Aroute : Total Route\u000Aroute =\u000A    oneOf\u000A        [ map Home (get top)\u000A        , map Increment (post (s \u0022increment\u0022))\u000A        , map Count (get (s \u0022count\u0022))\u000A        , map Slow (get (s \u0022slow\u0022))\u000A        ]\u000A        |> methodNotAllowed BadMethod\u000A        |> notFound Missing\u000A\u000Ahandle : Request -> Response\u000Ahandle req =\u000A    case Route.parse route req of\u000A        Home ->\u000A            Server.html 200 [] (page (countOf req))\u000A\u000A        Increment ->\u000A            let\u000A                _ =\u000A                    Process.send Counter.subject Counter.Increment\u000A            in\u000A            Server.empty 204 []\u000A\u000A        Count ->\u000A            Server.string 200 [] \u0022text/plain\u0022 (String.fromInt (countOf req))\u000A\u000A        Slow ->\u000A            let\u000A                _ =\u000A                    Process.sleep 300\u000A            in\u000A            Server.empty 204 []\u000A\u000A        BadMethod ->\u000A            Server.empty 405 []\u000A\u000A        Missing ->\u000A            Server.empty 404 []\u000A\u000AcountOf : Request -> Int\u000AcountOf _ =\u000A    Process.call Counter.subject 5000 (\u005Creply -> Counter.Get reply)\u000A```\u000A\u000ASelm is a rust compiler for elm flavored syntax that compiles into JavaScript for the browser and beam code for the backend. In this example it\u0027s doing some process stuff to keep track of the count in memory.\u000A\u000A## The Differences\u000A\u000AIt is a similar syntax to elm, there\u0027s only a few differences in the language itself. Most of these are around rough edges I missed from elixir pattern matching when using elm:\u000A\u000A1. You can have multiple matches in a case. In elm this would be invalid, you can only match one at a time.\u000A```selm\u000Acase status of\u000A  Pending | Loading ->\u000A    \u0022wait\u0022\u000A\u000A  Ready | Failed ->\u000A    \u0022go\u0022\u000A```\u000A\u000A2. cases can have guards\u000A\u000A```selm\u000Asize : Maybe Int -> String\u000Asize value =\u000A    case value of\u000A        Just n if n > 10 ->\u000A            \u0022large\u0022\u000A        Just _ ->\u000A            \u0022small\u0022\u000A        Nothing ->\u000A            \u0022none\u0022\u000A```\u000A\u000A3. Record and tuple patterns can match field values directly\u000A\u000A```selm\u000Acase user of\u000A  { age = 18, active = True, name } ->\u000A    name\u000A\u000A  { name } ->\u000A    name\u000A```\u000A\u000A4. there\u0027s binary pattern matching\u000A```selm\u000Acase input of\u000A  << \u0022PNG\u0022, version:8, len:16-little, payload:bytes-size(len), rest:bytes >> ->\u000A    \u0022png v\u0022 ++ String.fromInt version\u000A\u000A  << flag:1, level:7 >> ->\u000A    \u0022flags\u0022\u000A\u000A  _ ->\u000A    \u0022unknown\u0022\u000A```\u000A\u000A## What else can you do\u000A\u000AThere are a lot of things in the [documentation](https://selm.nathanjohnson320.workers.dev/docs/) but the examples are in the source itself which I don\u0027t know if I\u0027ll ever share. This is the full list of things it supports:\u000A\u000A#### Three targets\u000A* JavaScript: browser SPAs (Elm 0.19-compatible hard stack)\u000A* Erlang/BEAM: HTTP servers, DB, websockets, HTML SSR, OTP\u000A* AtomVM: microcontrollers (Device, flash/watch)\u000A\u000A#### Language (beyond Elm)\u000A* TEA (Model / Msg / init / update / subscriptions / view)\u000A* OR-patterns, pattern guards, nested record/tuple patterns\u000A* Binary patterns (<< … >>)\u000A* := resource/transaction bindings (BEAM)\u000A* database module, migration module, channel module, job module\u000A* Erlang / Elixir FFI (erlang \u0022mod\u0022 \u0022fun\u0022, elixir \u0022Mod\u0022 \u0022fun\u0022)\u000A\u000A#### HTTP + OTP (BEAM)\u000A* Server.application / Server.serve / Server.serveWithSupervisor\u000A* Per-request processes; pure handle : Request -> Response\u000A* Routing (Server.Route, Url / Url.Parser / Url.Builder)\u000A* JSON, HTML SSR, static files, CORS, cookies, TLS\u000A* Middleware (Server.Middleware)\u000A* Supervisor / Supervision, Actor, Process (listen / call / send / reply)\u000A* Distributed nodes: Node, Erpc, named subjects\u000A* Outbound HTTP: Req\u000A* Streaming uploads: StreamUpload, Multipart, Stream\u000A* Database + cache\u000A* SQL: Postgres and SQLite via database module + Repo\u000A* Tables, row security (Database.Security), indexes, sequences, typed columns (ints/uints/floats/uuid/json)\u000A* Query pipeline (access -> map -> select / selectAll) inside Repo.transaction\u000A* Migrations: ordered plans + live schema reconcile (no ad-hoc SQL in queries)\u000A* Cache: ETS and Valkey behind the same Cache API on named Repos\u000A* Changeset / Changeset.Validate\u000A\u000A#### Realtime\u000A* Typed websocket channels (Channel + Socket)\u000A* Derived codecs for join / up / down\u000A* PubSub + Channel.broadcast\u000A\u000A#### Auth + identity\u000A* Password (Argon2id; PBKDF2 verify)\u000A* Jwt (HS256 + RS256)\u000A* Auth.Session, Auth.Csrf, Auth.PasswordReset, Auth.RateLimit, Auth.OAuth\u000A* Cookies\u000A\u000A#### Email + content\u000A* Email (SMTP or HTTP webhook), verification tokens\u000A* Email.Mjml (+ attributes)\u000AOpenGraph, Rss, Csv\u000AHtml / Html.Document / attributes (SSR); Server.page + JS hydrate\u000A\u000A#### Jobs + ops\u000A* Durable Jobs + job module (enqueue, retries, cron; SQLite-backed in the example)\u000A* Logger, OpenTelemetry, Env / Env.Decode\u000A* File, Path, Bytes (+ encode/decode), Base64, Hash, Bitwise\u000A* Time / Time.Format, Duration, Random, Parser / Parser.Advanced\u000A\u000A#### AI protocols\u000A* In-app: Mcp, Acp, Port (stdio)\u000A* Tooling: selm-mcp, selm-acp, selm check --json, agent coding guide\u000A* Browser / JS hard stack (built-in, no dep)\u000A* selm/core, html, svg, browser, http, json, url, time, random, bytes, file, parser, virtual-dom. Same shape as Elm 0.19.3. Community Elm packages still come from the registry.\u000A\u000A#### CLI / packaging / DX\u000A* init, gen database / gen migration, check, deps, format, make, run, serve, dev (hot reload), console, release, export (static site), docs / docs-gen, test, publish, Mix-style CLI.* tasks\u000A* Hex packages + local path packages; OTP releases; LSP (VS Code/Cursor + Spacemacs)\u000A\u000ASo if you\u0027re interested in trying it feel free to reach out. Again I doubt I\u0027ll ever open source the thing but maybe someday.', date: '2026-11-13', title: 'Introducing selm', description: 'Write one familiar language. Compile it to JavaScript for interactive apps, to Erlang for servers, databases, and HTML on the BEAM, or to AtomVM for microcontrollers. Start small, then grow into full-stack.'},
		{id: '2026-11-11-knowing-when-to-leave', body: 'This one\u0027s a bit existential not so much related to all the low programming A.I. and tech stuff I\u0027ve been writing about recently.\u000A\u000AEvery now and again I get this feeling like something is uninteresting and a bit of a drag. This can be with work, or with hobbies like games or even painting to some extent. If I do something long enough eventually I just have this feeling of disinterest and melancholy. It\u0027s very hard to explain. But I know when I have this feeling it\u0027s time to stop doing whatever I was doing before and move onto something else (hyper fixation type things like embedded systems or big picture things like jobs etc.)\u000A\u000AMy team will probably hear about this later today anyways but I am leaving my current job after 5 years early next month. I had that same feeling like I had before, sometimes you just know. There\u0027s been way to many red flags as well especially more recently that make it feel like it\u0027s an extremely unhealthly place to work. I felt this a bit before I went on my vacation but right before I was going to come back I had that disinterest and melancholic feeling that I mentioned earlier. It was the day before I came back I was just feeling like, oh. I have to go back to work. Instead of being excited about talking to my coworkers and picking up where I left off it was none of that.\u000A\u000ASo I guess my advice to whoever\u0027s reading this is, look at what you\u0027re currently doing with your life. If you don\u0027t enjoy something then nothing will change unless you change it. Either by making your situation better or by stepping away.', date: '2026-11-11', title: 'Knowing When to Leave', description: 'At some point you know it\u0027s time to move on from your current work to something else'},
		{id: '2026-11-04-punching-above-your-weight', body: 'One of my coworkers shared a really interesting video with me yesterday and one of the things that was mentioned was that there\u0027s both responsible and irresposible AI use. Responsible AI use is when you understand the system you are working on and implement a change with AI within the bounds of your understanding. Irresponsible AI use is using AI when you don\u0027t understand what you are working on and use AI to build the thing anyway. A lot of what I am seeing inside and outside my job (at least in the USA markets) is the irresponsible end. That\u0027s what I would call punching above your weight.\u000A\u000A### Why do we care\u000A\u000APunching above your weight has a slew of horrible side effects which you can probably already see before even reading this. If you don\u0027t understand how to do something, but a tool allows you to do it anyway, when the tool stops working and the product breaks you are now permanently stuck. You don\u0027t understand what you\u0027ve built so you cannot understand how to fix it. What\u0027s worse, is probably when the current VC backing of AI runs out and every single AI cloud provider goes up 100x in price.\u000A\u000AI see this a lot at my current job. Someone builds some crazy feature or random app with claude. The feature breaks. Then they go back and forth 90 times with claude saying \u0022claude plz halp fix i no understand\u0022. This costs them like $20 in tokens today. In a year? Who knows maybe that\u0027s a $800 fix. At some point this cognitive gap will absolutely catch up.\u000A\u000AThe only times I will punch above my weight are when I want to do something that I know is really really really far fetched, and then see how close I can get to making that a reality. An example of this is I recently saw acadia, the elm backend. I liked the idea of elm on the server but thought the implementation didn\u0027t really make sense from someone who has built backend services for 10+ years so I spent my remaining personal cursor tokens on an implementation of backend elm that compiles to beam code. I don\u0027t plan to ever put this in production so I feel like that use case is someone responsible? idk though let me know what you think lmao.\u000A\u000A## Cognitive offloading\u000A\u000AFor myself at my current job punching above my weight isn\u0027t such a huge issue because I\u0027ve worked on things so long I usually know the service and module where problems are, I\u0027ve been doing elixir for 10 years, the UI hasn\u0027t really changed that much since then, so like for me implementing a new table or api or whatever is basically copy paste anyway. I am essentially never challenged and always punching under my weight here, so under that I think it\u0027s ok to offload my grind tasks to an LLM. One thing I do notice however, is that the more I use an LLM to do things at my job, the less I remember what I worked on. This may be due to the volume of tasks I\u0027m able to complete now that I do so many things so quickly they never end up in my mid or long term memory. It may also be the burn out contributing as well. I\u0027m not really sure. But this is something I\u0027ve started to keep an eye on.\u000A\u000A## Engineering culture is dying\u000A\u000AThis is the thing I\u0027ve noticed that makes me the most sad. The main reason I enjoy engineering or programming at all is that it gave me an outlet to talk to people at my regular job. I am not a person who actively seeks out conversations with folks, like at conferences I usually am just off on my own somewhere. But at my day job it was really nice to hop on a zoom or google meet and talk about random problems that I have or technical solutions I might have for other people\u0027s problems then get feedback and improve. \u000A\u000AWith claude this has been completely killed. My team doesn\u0027t talk anymore. They talk to claude and only claude. When they reply in slack, the reply is also claude generated. There\u0027s no collaboration with humans only claude and it is super depressing. I can understand why this happened, because it\u0027s way easier for a person to type in a message box and get a reply instantly than it is to message someone on slack or sit on a call for an hour and not get anywhere. But I feel like we lost the plot. The vibes are off and everyone seems sad about this but it\u0027s mandated from a company toplevel everywhere. Every company I see is operating this way and it\u0027s just very very sad.\u000A\u000AWell as always, we\u0027ll see how this goes.', date: '2026-11-04', title: 'Punching Above Your Weight', description: 'Why do we care, cognitive offloading, and why engineering culture is dying'},
		{id: '2026-10-30-refreshed-hatred', body: 'I went to the south of France for the past week or two on vacation with my girlfriend. Overall it was a very nice trip but with lots and lots of disruptions as you may have seen on the news. I was in Nice when they were rioting right across from the main street where looters smashed windows and beat and kicked each other. Rioting is obviously not the goal of a protest, but I genuinely understand how we got here.\u000A\u000AThe past few years have completely wrecked our societal fabric. You had covid, then the war in Ukraine, then AI came around, more wars, more rumours of wars, more job disruption, more hate. People are tired and people are angry. This protest turned riot in France was just a side effect of these inevitable outcomes from our current trajectory. I do feel in my gut that AI will in some way trigger a catastrophic outcome that we cannot recover from.\u000A\u000AFor me the biggest problem that I have with AI is it is built on theft and has become a very simple conduit for creative theft. Take this blog for example. If you wanted you could point a malicious AI at it say copy all the content and push it up to a new domain with slightly differents words, and in 99% of the models today they would just do it. No second thoughts they would just outright steal content and reproduce it as your own. That\u0027s how they were built though. AI was trained on our collective knowledge then sold back to us at a premium. This is so unbelievably wrong and makes me so incredibly angry but I\u0027m in a position where I feel like I can\u0027t really do anything to resolve that. I have to use AI at my job or else I will be terminated for not being as fast as the others. I have to have 10x output compared to previous quarters with AI or I will be terminated. It is so enfuriating I am literally about to throw my laptop just typing this all out.\u000A\u000ASo what do we do? I honestly don\u0027t know. I just know I am going back to my job monday with zero interest and burn out. I am so sick of everything in this industry. It\u0027s all toxic from the top down and it doesn\u0027t have a clear positive path forward.\u000A\u000AThe only thing that has given me remotely any hope or joy is the goatmire conference where people just got together and talked about different things and shared all kinds of interesting hardware ideas. There\u0027s also the nerves EU meetup where people present interesting things too. All in all I think hardware may be my only path forward as it\u0027s not completely wiped out by AI. But again, we\u0027ll see.', date: '2026-10-30', title: 'Refreshed Hatred', description: 'Back from vacation and full of thoughts'},
		{id: '2026-10-13-simple-concurrency', body: 'This is a bit of a random one but I often run into this issue where I need to ETL data out of postgress and reformat it and put it somewhere else. Our databases can run quite large so you can\u0027t really do the Repo.all variants without blowing up the pool so instead I leverage something like this:\u000A\u000A```elixir\u000Adefmodule MyApp.StreamETL do\u000A  @batch_size 500\u000A  @stream_concurrency 4\u000A\u000A  defp worker(parent, params, aggregate) do\u000A    receive do\u000A      {:batch, rows} ->\u000A        aggregate = process_batch(rows, params, aggregate)\u000A        send(parent, {:ack, self(), aggregate})\u000A        worker(parent, params, aggregate)\u000A\u000A      :done ->\u000A        aggregate\u000A    end\u000A  end\u000A\u000A  # Your ETL / reformatting work goes here\u000A  defp process_batch(rows, _params, aggregate) do\u000A    Enum.reduce(rows, aggregate, fn row, acc -> [row | acc] end)\u000A  end\u000A\u000A  defp stream_data(params, pids) do\u000A    params\u000A    # Can be any query function\u000A    |> build_query()\u000A    |> Repo.stream(max_rows: @batch_size)\u000A    |> Stream.chunk_every(@batch_size)\u000A    |> Enum.reduce({0, pids, []}, &dispatch_stream_batch/2)\u000A    |> drain_stream_batches()\u000A  end\u000A\u000A  defp dispatch_stream_batch(batch, {in_flight, free, acc}) do\u000A    # Block until a worker is free (backpressure)\u000A    {in_flight, free, acc} =\u000A      receive_stream_acks(in_flight, free, acc, @stream_concurrency - 1)\u000A\u000A    [worker_pid | free] = free\u000A    send(worker_pid, {:batch, batch})\u000A    {in_flight + 1, free, acc}\u000A  end\u000A\u000A  defp drain_stream_batches({in_flight, free, acc}) do\u000A    receive_stream_acks(in_flight, free, acc, 0)\u000A  end\u000A\u000A  defp receive_stream_acks(in_flight, free, acc, max_in_flight)\u000A       when in_flight <= max_in_flight do\u000A    {in_flight, free, acc}\u000A  end\u000A\u000A  defp receive_stream_acks(in_flight, free, acc, max_in_flight) do\u000A    receive do\u000A      {:ack, worker_pid, _worker_acc} ->\u000A        receive_stream_acks(in_flight - 1, [worker_pid | free], acc, max_in_flight)\u000A    end\u000A  end\u000A\u000A  # --- script / entrypoint ---\u000A\u000A  def run(params) do\u000A    parent = self()\u000A\u000A    # Spin up workers up to whatever concurrency you can tolerate\u000A    workers =\u000A      Enum.map(1..@stream_concurrency, fn _ ->\u000A        Task.async(fn -> worker(parent, params, []) end)\u000A      end)\u000A\u000A    # Repo.stream must run inside a transaction\u000A    Repo.transaction(\u000A      fn -> stream_data(params, Enum.map(workers, & &1.pid)) end,\u000A      timeout: :infinity\u000A    )\u000A\u000A    Enum.each(workers, &send(&1.pid, :done))\u000A    Enum.map(workers, &Task.await(&1, :infinity))\u000A  end\u000Aend\u000A```\u000A\u000AHow it works is that it sends messages from the stream results to the top level processor and each one goes until it hits a :done atom. At that point all the results are then returned. You can optionally ignore all the results or refactor to write somewhere else like another process etc etc. Very versatile. Anyways that\u0027s all for now.', date: '2026-10-13', title: 'Simple Concurrency', description: 'Random concurrency tip that I use pretty frequently at my jobs'},
		{id: '2026-10-11-first-elixir-app', body: 'About 10 years ago I launched my first production elixir application at my old job at red ventures. In hindsight it wasn\u0027t anything super exciting, but for me at that time it was the most exciting thing I had ever made.\u000A\u000A\u000A### The problem\u000AWe had an issue where content managers would update content on our websites to something that they weren\u0027t really allowed to say. Sometimes it would be stuff like guaranteeing a price or saying something about a specific discount in a specific state that wasn\u0027t applicable. Things like this. Obviously you have certain legal obligations you have to meet so you can\u0027t be putting out things that aren\u0027t accurate. Normally you could solve this by manual review but we had thousands of writings across tens of thousands of domains and sometimes an update to one page would affect hundreds of thousands of landing pages. We needed a way to validate that the content on certain pages was not changing.\u000A\u000A### Naive Solution\u000AOur first solution was a little node.js application that ran webdriver.io tests against configured pages with a user defined test suite. These tests were configured in a UI so our CX/product people could set up the tests themselves. They\u0027d pick the websites and then specific text to check for and then also they could add a step to check the screenshot against a previous screenshot. At this point in the web a lot of people were doing SPAs that rendered terribly with zero serverside content so a simple web scrape download would work, hence the webdriver.io with a full browser. This worked fine for about 10 webpages but after this it failed miserably because node.js could not handle parallel work like that. There were tens of thousands of web pages to check. We needed a solution with maximum concurrency.\u000A\u000A### The elixir pitch\u000AElixir was pretty new at this time, I had a couple of years of experience building hobby apps with it but nothing in a production environment. I knew it could handle a huge amount of concurrent requests so I spent a few days prototyping a solution that worked like this:\u000A\u000A* Quantum job poller polled the tests to run on an interval\u000A* Tests were enqueued to their own GenServer process under a general test supervisor\u000A* The GenServer handled raw webdriver requests to a headless chrome browser and the state of the tests was maintained in the GenServer (this was before oban existed).\u000A* Test results would post back to the DB as they completed so each step would have a pass/fail and a reason and the overall suite would also have a pass/fail\u000A\u000AI proposed this to my manager and he said \u0022sure let\u0027s do it\u0022. We had other options to use like AWS lambdas and stuff but the cloud cost of that was like 100x our elixir solution.\u000A\u000A### How did it go\u000A\u000AOverall things ran smoothly for a year or so. We ran over 2 million test suites across 40 million web pages. The only bottleneck we ran into was the resources of the browsers on our AWS EC2 instances but we eventually migrated to headless chrome and that cleared things right up. Elixir was never the problem, things just worked unsupervised for a long time. \u000A\u000AAfter a year and a half I got pulled onto some other project and the company said they didn\u0027t really need to maintain it anymore. It was put into the backlog and eventually shutdown, very sad.\u000A\u000ABut this is how tech goes. I dunno maybe it\u0027s different other places but every company I\u0027ve worked at went this way. We worked on one other elixir app maybe I\u0027ll talk about that some other time.\u000A\u000A### What Would I Do Differently\u000A\u000ASo if I were to build this today it would be ten billion times easier.\u000A\u000A1. Oban is a thing. We don\u0027t need to hand roll our own version of it with GenServers.\u000A2. Playwright is a thing and you can run it with headless browsers\u000A3. More formal test spec. When I wrote it the tests were a JSON schema but it wasn\u0027t strictly enforced. Now I would pick an open_api schema that defined the test structure up front. Maybe I would plug that into playwright\u0027s MCP so they could define the tests in plain english then convert to that.\u000A4. More layers in elixir. We did the app a little weird originally where the UI/API were PHP and node.js then the executor was elixir. I would just do the entire thing in elixir today.\u000A\u000ASo overall I\u0027d have a vanilla phoenix app, oban jobs for each test, and the tests driven through headless playwright. The tests can even run on lambdas nowadays which makes all of this even easier.', date: '2026-10-11', title: 'My First Elixir App', description: 'Reminiscing on my first production elixir app.'},
		{id: '2026-10-05-state-of-the-programming-union', body: 'To preface this, I do not use AI for any of these posts. They are poorly written with bad grammar by yours truly.\u000A\u000AWith that, hello, it\u0027s been a while.\u000A\u000ARight now the current state of the programming union is as follows\u000A* layoffs++++\u000A* hiring fill time+++++++\u000A* burnout+++++++++++++\u000A* fulfillment-------\u000A\u000ALet me elaborate on some of these.\u000A\u000A### Layoffs & Hiring Time\u000A\u000AI see a lot of doom and gloom with software these days in the era of AI. Some of this is warranted, some isn\u0027t. At a high level I can see lots of my former colleagues (and current colleagues) being terminated from their positions due to reorgs and redundancy changes. My current position is no different I am certain at some point I will be eliminated. If you are unfortunately laid off, you may also see that getting hired takes exponentially longer than it used to. My friends used to lock in a position in a few weeks after applying to 5 or 6 places. Now you submit 400 applications and maybe hear back from 20 and get 1 or 2 interviews. AI is flooding jobs with bogus applications because it\u0027s easy to lie and nobody is solving that half of the problem.\u000A\u000A### Burnout & Fulfilloment\u000A\u000AEven with that I still have some level of excitement about engineering in general. As AI improves, the cost to generate ideas drops further and further. Will the cost stand the test of time (ehhhhhhhhhh 20b loss from anthropic last year?) I don\u0027t think it will. Eventually we may see some form of government subsidization if things get bad enough but I doubt that likely we\u0027ll see a correction in the cost of hardware or local LLMs may at some point improve to the point where we don\u0027t need the cloud providers anymore. I\u0027m not sure. But anyways regarless of that I am absolutely feeling the burnout. It takes me 30 seconds to prompt cursor to pull a ticket and implement it while I much on a bag of chips. So if I am purely a prompt monkey knocking out a checklist without interacting with any humans then it\u0027s logically only a matter of time until I am eliminated. That\u0027s probably wrong though, I feel like niche expertise allows you some level of job security especially the way AI fails to understand brownfield projects. Maybe 1-2 years down the road at the curreent rate this won\u0027t be the case but we will see.\u000A\u000A### Where are we going\u000AThis is my take, and I\u0027ll probably be completely wrong, but I see AI continuing the exponential rise, engineers phasing into a different role where we\u0027re more product level focus instead of low level code focus, and what we used to know as a software engineer will go away. Maybe it will be called product engineering or something like this who knows. But at the very least the actual engineer salary will go down, the number of engineers will go down, and then and only then when AI has nothing left to train on but the remaining AI slop people will come back to software engineering. But again who knows we could get hit by an asteroid anyday.\u000A\u000A### How do we feel again\u000ASo one last thing, if you\u0027re like me and burnt out. The best way I\u0027ve found to get around that is by turning off the AI and hand crunching a problem. Not all problems. But specifically the problems that you personally find interesting. A quick example of this, I recently implemented atomvm_gleam which is just wrappers for atomvm\u0027s erlang APIs. I don\u0027t want to write that and I find it incredibly boring. What I find _not_ boring is to implement things on top of atomvm_gleam even very basic things like a blinky light on an ESP32 microcontroller. Could I do that in 3 seconds with an LLM? Sure, but that doesn\u0027t make me happy so I\u0027m not going to do it. Also go to conferences because I just attended goatmire and it restored my faith in the elixir community.', date: '2026-10-05', title: 'State of the Programming Union', description: 'What is happening?'},
		{id: '2024-07-24-selling-paintings', body: 'So this week I\u0027ve been unloading a ton of my stuff prepping for a move (Europe?). Furniture, clothes, DVDs I haven\u0027t moved\u000Asince 2014, and all of my paintings that have been in the attic of my garage for 3 years. I\u0027ve sold a lot of my paintings\u000Aon Etsy in the past but recently they just haven\u0027t been selling so I moved them to my own website. I haven\u0027t sold a single\u000Aone online since probably March 2023 so I figured it was time to toss them in the bin. Went and posted on Instagram \u0022hey I\u0027m\u000Agoing to toss these paintings if you want some let me know\u0022 and the result was dozens of people not only asking for the\u000Apaintings but also offering to pay for them.\u000A\u000AWhat did I learn from this? Well, you see before this I literally never advertised that I sold my paintings. I put them\u000Aup on facebook/instagram and that was it. I never posted on my website, never ran ads, never did anything. I just assumed\u000Apeople would find them and buy them. I was wrong. I was very wrong. I learned that if you want to sell something you have\u000Ato actually tell people you\u0027re selling it. I know, it\u0027s a crazy concept. I\u0027m not sure why I never did it before but\u000Ait really makes sense in hindsight. I guess maybe I didn\u0027t want the selling of my paintings to be the focus, it was more\u000Aabout the learning and the process of painting. But really if I want my goal to be painting full time part of that will\u000Ainvole selling them.\u000A\u000AI\u0027m still tossing most of my paintings but it was nice that out of the 600+ that were in my garage to go to the dump,\u000Amaybe 200 of them will go to folks\u0027 homes instead.\u000A', date: '2024-07-24', title: 'Selling Paintings', description: 'One quick thing I learned about selling paintings.'},
		{id: '2024-07-13-state-of-the-tech-market', body: 'The year is 2015. I\u0027m sitting in a coffee shop in San Jose, sipping on a\u000Alatte and reading the latest TechCrunch article about the latest tech IPO.\u000AThe tech market is booming, and everyone is talking about the next big thing.\u000A\u000AFast forward to 2024, and the tech market looks very different. The IPOs are\u000Astill happening, but the valuations are not as high as they used to be. The\u000Aunicorns are still around, but they are facing more scrutiny from investors\u000Aand regulators. The big tech companies are still making billions of dollars,\u000Abut they are still laying off workers and cutting costs.\u000A\u000ASo what\u0027s going on? What\u0027s driving these changes in the tech market? Here are\u000Asome observations on the current state of the tech market and where it might be\u000Aheaded in the future.\u000A\u000A## Interests Rates and Inflation\u000A\u000AOne of the biggest factors driving the changes in the tech market is the\u000Amacroeconomic environment. Interest rates are rising, inflation is picking up,\u000Aand the global economy is facing headwinds from geopolitical tensions and\u000Asupply chain disruptions. These factors are putting pressure on tech companies\u000Ato cut costs, increase efficiency, and focus on profitability.\u000A\u000AThe rise in interest rates is also making it more expensive for tech companies\u000Ato raise capital, which is putting pressure on their valuations. The days of\u000Aeasy money are over, and tech companies are having to work harder to justify\u000Atheir high valuations to investors.\u000A\u000ASo what happens when the easy money dries up? We are starting to see the\u000Aanswer to that question play out in the tech market. The unicorns are being\u000Aforced to go public, the big tech companies are facing antitrust scrutiny, and\u000Athe smaller tech companies are struggling to survive. It\u0027s a challenging\u000Aenvironment for tech companies, but it\u0027s also an opportunity for them to\u000Areinvent themselves and find new ways to grow.\u000A\u000AWe\u0027re also seeing layoffs and cost-cutting measures at many tech companies as\u000Athey try to weather the storm. This is leading to a lot of uncertainty in the\u000Atech job market, with many tech workers looking for new opportunities and\u000Arethinking their career paths.\u000A\u000A## The Rise of Remote Work\u000A\u000AOne of the biggest changes in the tech market in recent years has been the rise\u000Aof remote work. With the advent of high-speed internet and collaboration tools\u000Alike Slack and Zoom, it\u0027s now easier than ever for tech workers to work from\u000Aanywhere in the world. This has led to a boom in remote work opportunities, with\u000Amany tech companies now offering remote work as an option for their employees.\u000A\u000ARemote work has many benefits for tech workers, including the ability to work\u000Afrom anywhere, flexible hours, and a better work-life balance. It also has\u000Abenefits for tech companies, including access to a larger talent pool, reduced\u000Aoverhead costs, and increased employee satisfaction. As a result, many tech\u000Acompanies are now embracing remote work as a permanent part of their business\u000Amodel.\u000A\u000AWith remote work becoming more common, we are seeing companies shift their\u000Aresources overseas to take advantage of lower labor costs and access to\u000Ainternational talent. This has led to a rise in outsourcing and offshoring\u000Aarrangements, with many tech companies now working with remote teams in\u000Acountries like India, China, and Eastern Europe.\u000A\u000A## The Future of the Tech Market\u000A\u000ASo where is the tech market headed in the future? It\u0027s hard to say for sure,\u000Abut one thing is clear: the tech market is always changing. New technologies\u000Aare emerging, new business models are evolving, and new opportunities are\u000Aarising every day. The key for tech companies is to stay agile, adapt to\u000Achanging market conditions, and continue to innovate.\u000A', date: '2024-07-13', title: 'State of the Tech Market', description: 'Here are some observations on the current state of the tech market and where it might be headed in the future.'},
		{id: '2024-07-01-when-elixir-makes-sense', body: 'Most people don\u0027t know this and you can\u0027t really tell from my github, but I\u0027ve\u000Abeen writing Elixir code for over 10 years now. I know, I know, I don\u0027t look a\u000Aday over 25, but it\u0027s true. I was writing Elixir code before it was cool, before\u000Ait was even version 1.0.\u000A\u000AMy first professional elixir app was a E2E testing platform\u000Abuilt on top of webdriver and phoenix back in 2017. It was a great experience and I learned a\u000Alot about the language and the ecosystem. But working in a silo like that, I\u000Adidn\u0027t get to see how Elixir would work in a larger team or on a larger project.\u000A\u000AFast forward a couple years and I joined a team building a large Elixir app at Sprout. This\u000Awas an ERP system that had a lot of moving parts and a lot of complexity. I was\u000Areally impressed with how well Elixir held up in this context. The code was easy\u000Ato read, easy to reason about, and easy to test. The performance was great, and\u000Athe reliability was top notch. I got to work with the maintainer of dialyxir and\u000Alearned a lot about the deep parts of elixir from him. However, I also saw some\u000Aof the downsides of Elixir in this context. The compile times were slow, the\u000Atooling was lacking, and the ecosystem was still maturing.\u000A\u000ATwo years later, I joined a team building elixir microservices at STORD. This\u000Awas a great experience because I got to see how Elixir worked in a microservices\u000Aarchitecture. I learned a lot about how to build resilient systems with Elixir\u000Aand how to deploy them to production. I also got to see how Elixir worked in a\u000Ateam setting, with multiple developers working on the same codebase. After a few years\u000Athere I can say that elixir is not a great choice when it comes to microservices\u000Aarchitecture. The language is great, but the ecosystem is not mature enough to\u000Asupport microservices without a reasonable amount of effort.\u000A\u000AWe have about 20 microservices in production and they are all written in elixir and were\u000Amaintained by separate teams. The biggest problem we faced was the lack of\u000Atooling and the lack of best practices. We had to build a lot of tooling\u000Aourselves and we had to come up with our own best practices. This was a lot of\u000Awork and it slowed us down a lot. The dev teams were constantly fighting with\u000Aeach other over how to structure the code, how to test the code, and how to\u000Adeploy the code. This was a big problem and it made it hard to move fast. It was also extremely\u000Adifficult to onboard new developers because the learning curve was so steep. We\u000Ahad to spend a lot of time training new developers and getting them up to speed. If you look at\u000Aa language like Go, you can see that it has a lot of best practices and a lot of\u000Atooling built in. This makes it easy to onboard new developers and it makes it\u000Aeasy to move fast. Elixir is not there yet but I think it will get there in the\u000Afuture.\u000A\u000ASo, when does Elixir make sense? I think Elixir makes sense when you have a\u000Asmall team working on a large monolith. Elixir is great for building large\u000Amonoliths because the code is easy to read, easy to reason about, and easy to\u000Atest. The performance is great, the reliability is top notch, and as a standalone\u000Aservice it is easy to deploy.\u000A\u000AIt\u0027s not a great choice for microservices architecture, due to the lack of\u000Atooling and best practices but eventually it will get there.\u000A', date: '2024-07-01', title: 'When Elixir Makes Sense', description: 'Elixir is a powerful language, but it\u0027s not always the right choice for every project. Here are some situations where Elixir really shines and some where it might not be the best fit.'},
		{id: '2024-06-08-dealing-with-kafka-lag', body: 'We have a service at my company that essentially serves as a searchable cache for all of our orders. It\u0027s a relatively simple concept but the implementation\u000Ais a bit more complex. The service is built on top of Kafka events and every time there is a change to an order, a new event is produced and sent to the\u000Aservice. The service then consumes the event and updates elasticsearch with updated data.\u000A\u000AThis system has been working well for us for a while now, but recently we started to notice that the service was falling behind on consuming the kafka events.\u000A\u000A## The Problem\u000A\u000AWe produce millions of kafka events per hour. Every time an orer is created, updated, or child resources are updated (think line items, shipments, tracking events etc),\u000Awe get an event for that change, reload the order from every database (microservices so order data is stored across services), and update elasticsearch with the new\u000Adata. Yes I know what you\u0027re thinking, why are you querying the database instead of using microservices to update elasticsearch? Well, that\u0027s a story for another time\u000Ainvolving legacy code, technical debt, and some generally lazy decisions.\u000A\u000AThe DB reads were relatively fast but due to the size of the data we were pulling out and the volume of elasticsearch writes we were doing, the service was falling\u000Abehind on consuming the kafka events. We were seeing lag of up to 150k events at times. After we\u0027d have spikes up that high we would have to wait overnight when the\u000Awarehouses shut down for the lag to go away. This was causing the data in elasticsearch to be out of date and causing our customers to reach out about their order\u000Adata being stale.\u000A\u000A## Our Solution\u000A\u000AThere are a lot of ways to increase the throughput of a kafka consumer. You can increase the number of partitions, increase the number of consumers, increase the\u000Anumber of threads per consumer, kafka message size, etc. We could have done this but we use a cloud kafka provider which charges you more money based on the\u000Anumber of partitions and the amount of network used. So if we increased our partitions from 4 to 20, we would have been charged 5x more. Similarly, if we increased\u000Athe payload size of our messages, we would have been charged more for network usage. Increasing the consumers was also an option but we did not want to spin up more\u000Anodes just to handle the load because our service was already running on a beefy machine and not even utilizing all of its resources.\u000A\u000ASo we decided to take a multi faceted approach to solving the problem. Elixir has some unique threading/processing capabilities with genservers and that let us:\u000A\u000A1. Build a queue of events to process\u000A2. Handle each event in a separate process with a configurable number of workers\u000A3. Batch the writes to elasticsearch\u000A\u000A## Building a Queue\u000A\u000AWe built a queue of events to process by using a simple GenServer. When an event is consumed from kafka, we stored the message in the database and immediately acked\u000Athe message in kafka. The queue has telemetry metrics on it pushed into datadog which allow us to alert on the state of the queue itself. If we had a spike in\u000Aerrors or anything like that we could easily identify it. This chagne resulted in our kafka lag going from these huge spikes up to 100k down to exponentially\u000Asmaller spikes of about 40-50 but there were still bottlenecks in the actual processing of the messages.\u000A\u000AOne huge optimization we were able to make with this setup was deduping. When a message came in for an order and that order was already in the queue, we would\u000Ajust skip it. This is because we only had to reload the order once and update elasticsearch once. Under our old kafka implementation we couldn\u0027t dedupe because\u000Awe had no idea what was already being processed or in the kafka message queue already.\u000A\u000A## Handling Each Event in a Separate Process\u000A\u000AWe have a separate GenServer that acted as the queue processor. All it does it pull events from the database and process them. We can specify the number of child\u000Aworkers per kafka topic so if a specific topic is getting a lot of events (like delivery tracking), we can increase the number of workers to handle the load. This\u000Aallowed us to process more than the 4 events at a time that we were previously limited to. We could in theory process as many events as we wanted within the limits\u000Aof the kubernetes box, the DB, and elasticsearch. We settled on 40 workers per topic and that resulted in our message throughput increasing significantly (from 2 per\u000Asecond to 80 per second).\u000A\u000A80 requests per second was decent but we really wanted this to be 100+ so we started looking at batching the writes to elasticsearch.\u000A\u000A## Batching Writes to Elasticsearch\u000A\u000AThis was the final optimization that we made to the service. Instead of writing every order to elasticsearch in the message processor we made a separate GenServer\u000Athat the message processor would post out to when it was ready to write. When the batched messages got up to a size of 100 (or 5 seconds had passed since the last)\u000Awe would write the batch to elastic if there were messages to write. This allowed us to write 100 orders to elasticsearch in a single request instead of 100 requests\u000Ato elasticsearch. Our throughput went up a bit more to about 120 messages per second and we were happy enough with that result that we called it a day, popped the\u000Achampagne, and went home (not really, we just went back to work).\u000A\u000A## Conclusion\u000A\u000AThis was one of those transparent changes that nobody would really notice unless they were looking at the metrics. Our customers stopped complaining about stale\u000Adata and we were able to keep up with the kafka events. We were able to do this without increasing the cost of our kafka cluster, without increasing the number of\u000Anodes we were running, and without increasing the payload size of our messages. All it took was some elixir GenServers and a lot of trial and error to get it right.\u000A', date: '2024-06-08', title: 'Dealing with Kafka Consumer Lag', description: 'Sometimes your Kafka consumers can\u0027t keep up with the producer. Here\u0027s how I dealt with that issue recently.'},
		{id: '2022-12-20-deploy-elixir-phoenix-app-with-heroku-containers', body: 'Recently got a phoenix app running with heroku containers so I thought it would be helpful to others to see how it works. I\u0027ll be using a dummy app called `bob_ross` which just links out to a bunch of existing Bob Ross youtube videos.\u000A_NOTE: this is using elixir 1.11 so might not work with your version_\u000A\u000A## Configs\u000A\u000A### Dockerfiles and What Not\u000A\u000AThe first step is getting your Dockerfile ready to deploy. Thankfully the folks over at google posted a [nice sample](https://cloud.google.com/community/tutorials/elixir-phoenix-on-kubernetes-google-container-engine#dockerizing_your_application) dockerfile that can be easily moulded to work with heroku. Using this as a base we can easily modify it to work for heroku.\u000A\u000AStep 1 is to change the build step to use a specific version. You rarely want to use the latest tag on any Dockerfile because updated things might break your code.\u000A\u000A```docker\u000AFROM elixir:1.11-alpine\u000A```\u000A\u000ANow we want to update the build step because phoenix already includes a deploy command:\u000A\u000A```docker\u000ARUN cd ${phoenix_subdir}/assets \u005C\u000A  && npm install \u005C\u000A  && npm run deploy \u005C # Line changed from raw webpack\u000A  && cd .. \u005C\u000A  && mix phx.digest\u000A```\u000A\u000AThe last part is to drop all the gcloud specific code in the runtime container and add a user. You\u0027ll want to add your own user because by default docker uses root which can raise security issues.\u000A\u000A```docker\u000A# Only set this env var\u000AENV REPLACE_OS_VARS=true\u000A\u000A# For local dev, heroku will ignore this\u000AEXPOSE $PORT\u000A\u000AWORKDIR /opt/app\u000ACOPY --from=0 /opt/release .\u000ARUN addgroup -S elixir && adduser -H -D -S -G elixir elixir\u000ARUN chown -R elixir:elixir /opt/app\u000AUSER elixir\u000A\u000A# Heroku sets magical $PORT variable so we need to pass it to our app\u0027s start\u000ACMD PORT=$PORT exec /opt/app/bin/start_server start\u000A```\u000A\u000AYou should be left with a dockerfile that looks something like this (make sure you change the app_name arg from bob_ross to your app)\u000A\u000A```docker\u000A# https://cloud.google.com/community/tutorials/elixir-phoenix-on-kubernetes-google-container-engine\u000A# Build time container\u000AFROM elixir:1.11-alpine\u000A\u000AARG app_name=bob_ross\u000AARG phoenix_subdir=.\u000AARG build_env=prod\u000AENV MIX_ENV=${build_env} TERM=xterm\u000A\u000ARUN apk update \u005C\u000A  && apk --no-cache --update add nodejs nodejs-npm \u005C\u000A  && mix local.rebar --force \u005C\u000A  && mix local.hex --force\u000A\u000ARUN mkdir /app\u000ACOPY . /app\u000AWORKDIR /app\u000A\u000ARUN mix do deps.get, compile\u000ARUN cd ${phoenix_subdir}/assets \u005C\u000A  && npm install \u005C\u000A  && npm run deploy \u005C\u000A  && cd .. \u005C\u000A  && mix phx.digest\u000ARUN mix release ${app_name} \u005C\u000A  && mv _build/${build_env}/rel/${app_name} /opt/release \u005C\u000A  && mv /opt/release/bin/${app_name} /opt/release/bin/start_server\u000A\u000A# Runtime container\u000AFROM alpine:latest\u000ARUN apk update \u005C\u000A  && apk --no-cache --update add bash ca-certificates openssl-dev \u005C\u000A  && mkdir -p /usr/local/bin\u000A\u000AENV REPLACE_OS_VARS=true\u000A\u000A# For local dev, heroku will ignore this\u000AEXPOSE $PORT\u000A\u000AWORKDIR /opt/app\u000ACOPY --from=0 /opt/release .\u000ARUN addgroup -S elixir && adduser -H -D -S -G elixir elixir\u000ARUN chown -R elixir:elixir /opt/app\u000AUSER elixir\u000A\u000A# Heroku sets magical $PORT variable\u000ACMD PORT=$PORT exec /opt/app/bin/start_server start\u000A```\u000A\u000AI also used this .dockerignore so the builds were faster and didn\u0027t have unnecessary files in them\u000A\u000A```\u000A/_build/\u000A/assets/node_modules/\u000A/deps/\u000A/doc/\u000A/priv/static/\u000A/test/\u000A/tmp/\u000A.dockerignore\u000ADockerfile\u000A```\u000A\u000AWith that dockerfile you could try to deploy but it won\u0027t work because there\u0027s other code changes you need to make.\u000A\u000A### Config Changes\u000A\u000AIf you\u0027re coming from a slightly older elixir version you\u0027ll need to update how you pull in Config since it will error out in releases.\u000A\u000AStart by changing references of `use Mix.Config` to `import Config` in all your configuration files. The former way of instantiating configs is deprecated now.\u000A\u000ANext, you\u0027ll want to rename you `prod.secret.exs` file to `releases.exs`. You\u0027ll also need to remove the last line of `prod.exs` that imports the secret config. While you\u0027re in the `prod.exs` update your Endpoint configuration and strip out the line `  url: [host: \u0022example.com\u0022, port: 80],`. We can do this in our releases.exs so it pulls from the environment variables properly\u000A\u000AIn `releases.exs` we\u0027ll want to change a couple things. First if you haven\u0027t already uncomment the `ssl: true` line under the Repo config if you\u0027re using heroku postgres so it will work properly. Now change the Endpoint configuration to the following (using your app name, not BobRoss again):\u000A\u000A```elixir\u000Aconfig :bob_ross, BobRossWeb.Endpoint,\u000A  url: [host: \u0022bobrs.herokuapp.com\u0022, port: String.to_integer(System.fetch_env!(\u0022PORT\u0022))],\u000A  check_origin: [\u0022//bobrs.herokuapp.com\u0022],\u000A  http: [\u000A    port: String.to_integer(System.fetch_env!(\u0022PORT\u0022)),\u000A    transport_options: [socket_opts: []]\u000A  ],\u000A  server: true,\u000A  code_reloader: false,\u000A  secret_key_base: secret_key_base\u000A```\u000A\u000AOne notable thing that I had to do here was empty the socket_opts list. Whenever I passed the default `:inet6` it would throw weird exceptions. Also make sure that any references to \u0022PORT\u0022 throw errors if it isn\u0027t set. Your app will fail to boot and it\u0027s easier to diagnose if it raises.\u000A\u000AYou\u0027ll also need to make sure you put any static endpoint configuration in prod.exs. Otherwise, you\u0027ll get weird exceptions like `** (ArgumentError) expected these options to be unchanged from compile time: [:force_ssl]`\u000A\u000AThe last configuration change I had to make was in `mix.exs`. You\u0027ll need to add a releases list with your app so `mix release {app_name}` works.\u000A\u000ASo inside mix.exs in the `project` function we need to add:\u000A\u000A```elixir\u000Areleases: [\u000A   bob_ross: [\u000A     include_executables_for: [:unix],\u000A     applications: [runtime_tools: :permanent]\u000A   ]\u000A ]\u000A```\u000A\u000AMake sure the key in the list i.e. \u0022bob_ross:\u0022 matches your app name otherwise you\u0027ll get an error that it\u0027s not a release. The valid arguments you can pass to it can be found in the [hexdocs for mix release](https://hexdocs.pm/mix/Mix.Tasks.Release.html#module-options)\u000A\u000AMy full mix.exs project function looks like this\u000A\u000A```elixir\u000Adefmodule BobRoss.MixProject do\u000A  use Mix.Project\u000A\u000A  def project do\u000A    [\u000A      app: :bob_ross,\u000A      version: \u00220.1.0\u0022,\u000A      elixir: \u0022~> 1.7\u0022,\u000A      elixirc_paths: elixirc_paths(Mix.env()),\u000A      compilers: [:phoenix, :gettext] ++ Mix.compilers(),\u000A      start_permanent: Mix.env() == :prod,\u000A      aliases: aliases(),\u000A      deps: deps(),\u000A      releases: [\u000A        bob_ross: [\u000A          include_executables_for: [:unix],\u000A          applications: [runtime_tools: :permanent]\u000A        ]\u000A      ]\u000A    ]\u000A  end\u000A\u000A  # Rest omitted\u000A  ...\u000Aend\u000A```\u000A\u000A### Heroku Application config\u000A\u000AOn heroku you\u0027ll need to add your `SECRET_KEY_BASE` variable under settings or via CLI so the app doesn\u0027t crash (`mix phx.gen.secret`) and also add a postgres DB if you\u0027re using that so you get the DATABASE_URL variable.\u000A\u000A## Deployment\u000A\u000A### CLI Commands\u000A\u000AOnce you have the dockerfile and config changes done you can run the app locally to see if it starts up. Make sure you have the environment variables set ($DATABASE_URL, $SECRET_KEY_BASE)\u000A\u000A```bash\u000A$ docker build -t <your app> .\u000A$ docker run -p 4000:4000 -e POOL_SIZE=2 -e PORT=4000 -e DATABASE_URL=$DATABASE_URL -e SECRET_KEY_BASE=$SECRET_KEY_BASE <your app>\u000A```\u000A\u000AAnd if that goes well (app loads on localhost:4000) you can deploy it to heroku with their cli. Note that you will need to login to their container service before pushing `heroku container:login`\u000A\u000A```bash\u000Aheroku container:push web -a <your app>\u000Aheroku container:release web -a <your app>\u000A```\u000A\u000A## Running Migrations and Seeds\u000A\u000AThis isn\u0027t directly related to deployment but if you need to run a one off task via the cli on heroku it is not as easy with mix releases.\u000A\u000AFirst you\u0027ll need to wrap your commands in a mix task or module that can be run through eval. For example this is my `release.ex` file\u000A\u000A```elixir\u000Adefmodule BobRoss.Release do\u000A  @app :bob_ross\u000A\u000A  @doc \u0022\u0022\u0022\u000A  bin/start_server eval \u0027BobRoss.Release.migrate()\u0027\u000A  \u0022\u0022\u0022\u000A  def migrate do\u000A    for repo <- repos() do\u000A      {:ok, _, _} = Ecto.Migrator.with_repo(repo, &Ecto.Migrator.run(&1, :up, all: true))\u000A    end\u000A  end\u000A\u000A  @doc \u0022\u0022\u0022\u000A  bin/start_server eval \u0027BobRoss.Release.rollback(repo, version)\u0027\u000A  \u0022\u0022\u0022\u000A  def rollback(repo, version) do\u000A    {:ok, _, _} = Ecto.Migrator.with_repo(repo, &Ecto.Migrator.run(&1, :down, to: version))\u000A  end\u000A\u000A  @doc \u0022\u0022\u0022\u000A  bin/start_server eval \u0027BobRoss.Release.seed()\u0027\u000A  \u0022\u0022\u0022\u000A  def seed() do\u000A    filename = Application.app_dir(:bob_ross, \u0022priv/repo/seeds.exs\u0022)\u000A\u000A    for repo <- repos() do\u000A      {:ok, _, _} =\u000A        Ecto.Migrator.with_repo(repo, fn _repo ->\u000A          if File.regular?(filename) do\u000A            {:ok, Code.eval_file(filename)}\u000A          else\u000A            {:error, \u0022Seeds file not found.\u0022}\u000A          end\u000A        end)\u000A    end\u000A  end\u000A\u000A  defp start_minimal() do\u000A    Application.ensure_all_started(:ssl)\u000A    Application.load(@app)\u000A  end\u000A\u000A  defp repos do\u000A    start_minimal()\u000A    Application.fetch_env!(@app, :ecto_repos)\u000A  end\u000Aend\u000A```\u000A\u000AThat will let me run `heroku run bash` or I could run these commands directly `heroku run \u0022bin/start_server eval \u0027BobRoss.Release.migrate()\u0027\u0022` and that would run the migrations on my dyno.\u000A\u000AI think that\u0027s everything I had to do if there\u0027s any typos or misconfiguration let me know!\u000A', date: '2022-12-20', title: 'Deploy Elixir Phoenix App with Heroku Containers', description: 'Step by step guide for taking a mix phx.new app and turning it into a dockerized mix release app.'},
		{id: '2022-01-18-remixrun-cloudflare-workers-supabase-tailwind', body: '## Setup\u000A\u000A_Miniflare will only work with node >=16.7 so make sure you have a compatible node version installed before this_\u000A\u000AStart up the create-remix cli\u000A\u000A```\u000Anpx create-remix@latest\u000A```\u000A\u000ASelect Cloudflare Workers\u000A\u000A![remix cli selecting cloudflare workers](/img/articles/2022-01-18-remixrun-cloudflare-workers-supabase-tailwind/remix-setup.png)\u000A\u000AYou can use typescript or javascript. For this I\u0027m using typescript.\u000A\u000AAdd concurrently to build the css, worker, and remix dev at the same time. Also at dotenv for environment variable injection locally (don\u0027t commit your .env). You also need to add the serve package because it doesn\u0027t get added by the create script for some reason.\u000A\u000A```\u000Anpm install --save-dev concurrently dotenv @remix-run/serve\u000A```\u000A\u000AUpdate the dev script to concurrently build and run the worker locally\u000A\u000A```\u000A\u0022dev\u0022: \u0022concurrently \u005C\u0022node -r dotenv/config node_modules/.bin/remix dev\u005C\u0022 \u005C\u0022npm run start\u005C\u0022\u0022,\u000A```\u000A\u000ANow if you run `yarn dev` or `npm run dev` it should start your app on localhost:8787\u000A\u000A![local remix starter page](/img/articles/2022-01-18-remixrun-cloudflare-workers-supabase-tailwind/remix-starter.png)\u000A\u000A## Tailwind\u000A\u000AInstall dependencies\u000A\u000A```\u000Anpm install --save @headlessui/react @heroicons/react @tailwindcss/forms tailwindcss\u000A```\u000A\u000AAdd a build command for the css to package.json \u0022scripts\u0022\u000A\u000A```\u000A\u0022dev:css\u0022: \u0022tailwindcss -i ./styles/tailwind.css -o ./app/tailwind.css --watch\u0022,\u000A```\u000A\u000AUpdate the \u0022dev\u0022 script in package.json to concurrently build the css, remix, and worker\u000A\u000A```\u000A\u0022dev\u0022: \u0022concurrently \u005C\u0022npm run dev:css\u005C\u0022 \u005C\u0022node -r dotenv/config node_modules/.bin/remix dev\u005C\u0022 \u005C\u0022npm run start\u005C\u0022\u0022,\u000A```\u000A\u000AAdd tailwind.config.js to the root of your app\u000A\u000A```javascript\u000Amodule.exports = {\u000A  content: [\u0027./app/**/*.{ts,tsx}\u0027],\u000A  theme: {\u000A    extend: {},\u000A  },\u000A  plugins: [require(\u0027@tailwindcss/forms\u0027)],\u000A}\u000A```\u000A\u000ACreate a styles directory with the base tailwind css in it so the dev:css command will process it\u000A\u000A```css\u000A/* styles/tailwind.css */\u000A@tailwind base;\u000A@tailwind components;\u000A@tailwind utilities;\u000A```\u000A\u000ANow in the app/root.tsx we need to import and use the styles\u000A\u000A```typescript\u000Aimport styles from \u0027./tailwind.css\u0027\u000A\u000Aexport function links() {\u000A  return [\u000A    // This is optional but is how to add a google font\u000A    {\u000A      rel: \u0027stylesheet\u0027,\u000A      href: \u0027https://fonts.googleapis.com/css?family=Open+Sans\u0027,\u000A    },\u000A    { rel: \u0027stylesheet\u0027, href: styles },\u000A  ]\u000A}\u000A```\u000A\u000AIn the root.tsx if we wrap the `<Outlet />` in some tailwind styles it should display properly\u000A\u000A```\u000A<div className=\u0022relative bg-white overflow-hidden\u0022>\u000A  <div className=\u0022mt-4\u0022>\u000A    <Outlet />\u000A   </div>\u000A</div>\u000A```\u000A\u000A![remix home after adding tailwind](/img/articles/2022-01-18-remixrun-cloudflare-workers-supabase-tailwind/remix-starter-tailwind.png)\u000A\u000A## Supabase\u000A\u000AI won\u0027t go into much of the details on this but the below setup should get your cloudflare worker running with supabase. The main issues I ran into are that cloudflare workers don\u0027t have XMLHTTPRequest defined so you have to bind a fetch variable. Also the environment variables are globals not the usual `process.env.<VAR_NAME>`.\u000A\u000AStep one is to install supabase\u000A\u000A```\u000Anpm install --save @supabase/supabase-js\u000A```\u000A\u000AThen add your supabase url and anon key to cloudflare secrets with wrangler. You can add them to your .env locally and they will get injected the same way.\u000A\u000A```\u000Awrangler secret put SUPABASE_URL\u000A...enter the url\u000A\u000Awrangler secret put SUPABASE_ANON_KEY\u000A...enter the key\u000A```\u000A\u000ANow we need to create a client that will use the right environment variables and fetch to work.\u000A\u000A```typescript\u000A// app/db.ts\u000Aimport { createClient } from \u0027@supabase/supabase-js\u0027\u000A\u000Aexport const supabase = () => {\u000A  // Globals are from cloudflare secrets\u000A  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {\u000A    fetch: fetch.bind(globalThis),\u000A  })\u000A}\u000A```\u000A\u000ATo fix the typescript errors on the SUPABASE_URL and SUPABASE_ANON_KEY environment variables you\u0027ll need to make a bindings.d.ts as mentioned here: https://github.com/cloudflare/workers-types#using-bindings\u000A\u000A```typescript\u000Aexport {}\u000A\u000Adeclare global {\u000A  const SUPABASE_ANON_KEY: string\u000A  const SUPABASE_URL: string\u000A}\u000A```\u000A\u000AWith that in place you can use it in your type files i.e.\u000A\u000A```typescript\u000A// app/series.ts\u000Aimport { Season } from \u0027./season\u0027\u000Aimport { supabase } from \u0027./db\u0027\u000A\u000Aexport type Series = {\u000A  index: number\u000A  title: string\u000A  seasons: Season[]\u000A}\u000A\u000Aexport async function listSeries(): Promise<Series[]> {\u000A  const { data } = await supabase().from(\u0027series\u0027).select(`\u000A  index,\u000A  title,\u000A  seasons (\u000A    index\u000A  )\u000A`)\u000A\u000A  return data as Series[]\u000A}\u000A```\u000A\u000AAnd in your loader\u000A\u000A```typescript\u000Aexport const loader: LoaderFunction = async ({ params }) => {\u000A  const series = await listSeries()\u000A\u000A  return {\u000A    series,\u000A  }\u000A}\u000A```\u000A', date: '2022-01-18', title: 'remix.run + cloudflare workers + supabase + tailwind', description: 'A quick guide on how to use remix.run with cloudflare workers, supabase, and tailwindcss.'},
		{id: '2020-10-01-building-a-terminal-internet-radio-player', body: 'One of my friends came to me with a problem, he wanted to listen to epic rock radio but all the players he used killed his computer due to CPU/RAM usage. So for whatever reason I thought it would make sense to write a terminal player for epic rock radio. This is the result.\u000A\u000A![UI of the radio player in the terminal](/img/articles/2020-10-01-building-a-terminal-internet-radio-player/epic-rock-screen.png)\u000A\u000A## Starting out\u000A\u000ATo start I needed to figure out how internet radio even works. Step 1 was inspecting the HTTP request for their web player.\u000A\u000A![Headers in the chrome devtools of a request to epic rock radio](/img/articles/2020-10-01-building-a-terminal-internet-radio-player/epic-rock-headers.png)\u000A\u000AIn the response headers I noticed something called shoutcast and on a quick google I found that shoutcast uses icecast headers for metadata about the audio tracks playing. The body of the response is the audio stream that is encoded as mp3. The headers also tell you what the bitrate and sample rate should be. There were a few icecast parsers so I just went with the simplest one `icecast-parser`. With that package you can get metadata for the station when it changes as long as you pass `notifyOnChangeOnly: true`.\u000A\u000A```javascript\u000Aimport { Parser } from \u0027icecast-parser\u0027\u000Aimport query from \u0027querystring\u0027\u000A\u000Aconst url = \u0027http://jenny.torontocast.com:8064/stream\u0027\u000Aconst radioStation = new Parser({ url, notifyOnChangeOnly: true })\u000AradioStation.on(\u0027metadata\u0027, (metadata) => {\u000A  let params = query.decode(metadata.get(\u0027StreamUrl\u0027))\u000A  console.log(params)\u000A})\u000A```\u000A\u000A## Playing the audio\u000A\u000Aicecast-parser also returns the stream but I had an awful time getting that to play properly so I used http instead. Now I couldn\u0027t find a good node library to play raw mp3 streams but I did manage to find one for wav (in the `speaker` package). The problem with that is that you can\u0027t just pipe an mp3 into wav because it\u0027s encoded as MP3! So I had to find or write something that would do this for me. Luckily the node lame package does this but it doesn\u0027t work with newer node versions so I had to use a fork with `@suldashi/lame`. Using the bitrate and samplerate from the headers you can initialize you speaker pipeline and then build a pipeline of http -> mp3 to wav decoder -> speaker which will play the audio for you.\u000A\u000A```javascript\u000Aimport http from \u0027http\u0027\u000Aimport Speaker from \u0027speaker\u0027\u000Aimport lame from \u0027@suldashi/lame\u0027\u000Aimport wav from \u0027wav\u0027\u000A\u000Aconst speaker = new Speaker({\u000A  channels: 2,\u000A  bitDepth: 16,\u000A  sampleRate: 44100,\u000A})\u000A\u000Aconst decoder = new lame.Decoder()\u000Adecoder.on(\u0027format\u0027, (format) => {\u000A  const writer = new wav.Writer(format)\u000A  decoder.pipe(writer).pipe(speaker)\u000A})\u000A\u000Ahttp.get(url, (res) => {\u000A  res.pipe(decoder)\u000A})\u000A```\u000A\u000ASo at this point I had the metadata and a raw wav stream playing but there wasn\u0027t any UI around it. At twilio signal they built a CLI tool for their conference using ink ([blog article here](https://www.twilio.com/blog/building-conference-cli-in-react)) and that seemed cool so I went ahead and pulled that in.\u000A\u000A## The TUI (Terminal UI)\u000A\u000AInk uses react which is interesting for a terminal application, especially a node.js application, because normally you have a bunch of build processes setup to webpack/rollup/parcel the bundle to work properly. I went with vanilla babel because I didn\u0027t want to spend more than 45 minutes on the app. I had to write my own image component because the one that is in the inkjs docs throws an error on its latest version but the gist is below\u000A\u000A```javascript\u000Aimport React, { useState, useEffect } from \u0027react\u0027\u000Aimport { render, useInput, Box, Text, Newline } from \u0027ink\u0027\u000Aimport BigText from \u0027ink-big-text\u0027\u000Aimport Divider from \u0027ink-divider\u0027\u000Aimport Image from \u0027./image.dist\u0027\u000A\u000Aconst UI = () => {\u000A  const [meta, setMeta] = useState({})\u000A\u000A  useEffect(() => {\u000A    radioStation.on(\u0027metadata\u0027, (metadata) => {\u000A      let params = query.decode(metadata.get(\u0027StreamUrl\u0027))\u000A      setMeta(params)\u000A    })\u000A\u000A    http.get(url, (res) => {\u000A      res.pipe(decoder)\u000A    })\u000A\u000A    decoder.on(\u0027format\u0027, (format) => {\u000A      const writer = new wav.Writer(format)\u000A      decoder.pipe(writer).pipe(speaker)\u000A    })\u000A\u000A    return () => {}\u000A  }, [])\u000A\u000A  return (\u000A    <Box flexDirection=\u0022column\u0022>\u000A      <Box justifyContent=\u0022center\u0022>\u000A        <BigText text=\u0022Epic Rock Radio\u0022 />\u000A      </Box>\u000A\u000A      <Box flexDirection=\u0022row\u0022 justifyContent=\u0022center\u0022>\u000A        <Box\u000A          borderStyle=\u0022bold\u0022\u000A          width=\u002220%\u0022\u000A          justifyContent=\u0022center\u0022\u000A          alignItems=\u0022center\u0022\u000A        >\u000A          <Image width=\u002240%\u0022 src={meta.picture}></Image>\u000A        </Box>\u000A\u000A        <Box\u000A          borderStyle=\u0022bold\u0022\u000A          width=\u002280%\u0022\u000A          flexDirection=\u0022column\u0022\u000A          justifyContent=\u0022center\u0022\u000A          padding={1}\u000A        >\u000A          <Divider title=\u0022Now Playing\u0022></Divider>\u000A          <Newline></Newline>\u000A          <Text bold>{meta.title}</Text>\u000A          <Text>\u000A            {meta.artist} - {meta.album}\u000A          </Text>\u000A          <Newline></Newline>\u000A\u000A          <Divider title=\u0022Controls\u0022></Divider>\u000A          <Newline></Newline>\u000A          <Text>(q) Quit</Text>\u000A        </Box>\u000A      </Box>\u000A    </Box>\u000A  )\u000A}\u000A\u000Arender(<UI />)\u000A```\u000A\u000A```javascript\u000Aimport React, { useState, useEffect } from \u0027react\u0027\u000Aimport { Box, Text } from \u0027ink\u0027\u000Aimport terminalImage from \u0027terminal-image\u0027\u000Aimport got from \u0027got\u0027\u000A\u000Aconst Image = (props) => {\u000A  const [imageData, setImageData] = useState(\u0027\u0027)\u000A\u000A  useEffect(() => {\u000A    ;(async () => {\u000A      if (!props.src) return\u000A      const body = await got(\u000A        `http://www.kaidata.com/pictures/${props.src}`,\u000A      ).buffer()\u000A      const response = await terminalImage.buffer(body, {\u000A        preserveAspectRatio: true,\u000A        width: props.width,\u000A        height: props.width,\u000A      })\u000A      setImageData(response)\u000A    })()\u000A\u000A    return () => {}\u000A  }, [props.src])\u000A\u000A  return (\u000A    <Box>\u000A      <Text>{imageData}</Text>\u000A    </Box>\u000A  )\u000A}\u000A\u000Amodule.exports = Image\u000A```\u000A\u000AEvery time the metadata is retrieved it re-renders the terminal UI with new album info and an image. I also added some user controls which you can browse in the source codes.\u000A\u000A## Links Links Links\u000A\u000A- [ink](https://github.com/vadimdemedes/ink)\u000A- [speaker](https://www.npmjs.com/package/speaker)\u000A- [icecast-parser](https://www.npmjs.com/package/icecast-parser)\u000A- [source code](https://github.com/nathanjohnson320/epic_rock_radio)\u000A- [npm package](https://www.npmjs.com/package/epic_rock_radio)\u000A', date: '2020-10-01', title: 'Building a Terminal Internet Radio Player', description: 'Leveraging ink.js and various media libraries you can play internet radio via your terminal!'}
	]);
var $selm$core$List$find = F2(
	function (predicate, list) {
		find:
		while (true) {
			if (!list.b) {
				return $selm$core$Maybe$Nothing;
			} else {
				var first = list.a;
				var rest = list.b;
				if (predicate(first)) {
					return $selm$core$Maybe$Just(first);
				} else {
					var $temp$predicate = predicate,
						$temp$list = rest;
					predicate = $temp$predicate;
					list = $temp$list;
					continue find;
				}
			}
		}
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
var $selm$core$Basics$neq = _Utils_notEqual;
var $selm$core$String$endsWith = _String_endsWith;
var $selm$core$String$slice = _String_slice;
var $selm$core$Basics$negate = function (n) {
	return -n;
};
var $selm$core$String$dropRight = F2(
	function (n, string) {
		return (n < 1) ? string : A3($selm$core$String$slice, 0, -n, string);
	});
var $author$project$Main$normalize = function (path) {
	return ((path !== '/') && A2($selm$core$String$endsWith, '/', path)) ? A2($selm$core$String$dropRight, 1, path) : path;
};
var $author$project$CommentBox$List = F2(
	function (a, b) {
		return {$: 'List', a: a, b: b};
	});
var $selm$json$Json$Decode$map = _Json_map1;
var $selm$json$Json$Decode$map2 = _Json_map2;
var $selm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 'Normal':
			return 0;
		case 'MayStopPropagation':
			return 1;
		case 'MayPreventDefault':
			return 2;
		default:
			return 3;
	}
};
var $selm$html$Html$a = _VirtualDom_node('a');
var $selm$html$Html$p = _VirtualDom_node('p');
var $selm$html$Html$h1 = _VirtualDom_node('h1');
var $selm$html$Html$div = _VirtualDom_node('div');
var $selm$json$Json$Encode$string = _Json_wrap;
var $selm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$selm$json$Json$Encode$string(string));
	});
var $selm$html$Html$Attributes$href = function (url) {
	return A2(
		$selm$html$Html$Attributes$stringProperty,
		'href',
		_VirtualDom_noJavaScriptUri(url));
};
var $selm$virtual_dom$VirtualDom$node = function (tag) {
	return _VirtualDom_node(
		_VirtualDom_noScript(tag));
};
var $selm$html$Html$node = $selm$virtual_dom$VirtualDom$node;
var $selm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $selm$html$Html$text = $selm$virtual_dom$VirtualDom$text;
var $selm$html$Html$Attributes$class = $selm$html$Html$Attributes$stringProperty('className');
var $selm$html$Html$ul = _VirtualDom_node('ul');
var $selm$html$Html$nav = _VirtualDom_node('nav');
var $selm$html$Html$Attributes$rel = _VirtualDom_attribute('rel');
var $selm$html$Html$Document$body = _VirtualDom_node('body');
var $selm$html$Html$Document$head = _VirtualDom_node('head');
var $selm$html$Html$Document$html = _VirtualDom_node('html');
var $selm$html$Html$Document$link = _VirtualDom_node('link');
var $selm$html$Html$Document$meta = _VirtualDom_node('meta');
var $selm$html$Html$Attributes$name = $selm$html$Html$Attributes$stringProperty('name');
var $selm$html$Html$Attributes$content = $selm$html$Html$Attributes$stringProperty('content');
var $author$project$OpenGraph$name = F2(
	function (key, value) {
		return A2(
			$selm$html$Html$Document$meta,
			_List_fromArray(
				[
					$selm$html$Html$Attributes$name(key),
					$selm$html$Html$Attributes$content(value)
				]),
			_List_Nil);
	});
var $selm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$selm$core$List$foldl,
							fn,
							acc,
							$selm$core$List$reverse(r4)) : A4($selm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $selm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($selm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $selm$core$List$append = F2(
	function (xs, ys) {
		if (!ys.b) {
			return xs;
		} else {
			return A3($selm$core$List$foldr, $selm$core$List$cons, ys, xs);
		}
	});
var $selm$core$List$concat = function (lists) {
	return A3($selm$core$List$foldr, $selm$core$List$append, _List_Nil, lists);
};
var $selm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $selm$html$Html$Attributes$attribute = $selm$virtual_dom$VirtualDom$attribute;
var $author$project$OpenGraph$property = F2(
	function (key, value) {
		return A2(
			$selm$html$Html$Document$meta,
			_List_fromArray(
				[
					A2($selm$html$Html$Attributes$attribute, 'property', key),
					$selm$html$Html$Attributes$content(value)
				]),
			_List_Nil);
	});
var $author$project$OpenGraph$objectTypeToString = function (objectType) {
	if (objectType.$ === 'Website') {
		return 'website';
	} else {
		return 'article';
	}
};
var $author$project$OpenGraph$tags = function (opts) {
	var imageTags = function () {
		var _v2 = opts.image;
		if (_v2.$ === 'Just') {
			var src = _v2.a;
			return _List_fromArray(
				[
					A2($author$project$OpenGraph$property, 'og:image', src),
					A2($author$project$OpenGraph$name, 'twitter:image', src)
				]);
		} else {
			return _List_Nil;
		}
	}();
	var siteTags = function () {
		var _v1 = opts.siteName;
		if (_v1.$ === 'Just') {
			var site = _v1.a;
			return _List_fromArray(
				[
					A2($author$project$OpenGraph$property, 'og:site_name', site)
				]);
		} else {
			return _List_Nil;
		}
	}();
	var card = function () {
		var _v0 = opts.image;
		if (_v0.$ === 'Just') {
			return 'summary_large_image';
		} else {
			return 'summary';
		}
	}();
	return $selm$core$List$concat(
		_List_fromArray(
			[
				_List_fromArray(
				[
					A2($author$project$OpenGraph$name, 'description', opts.description),
					A2($author$project$OpenGraph$property, 'og:title', opts.title),
					A2($author$project$OpenGraph$property, 'og:description', opts.description),
					A2($author$project$OpenGraph$property, 'og:url', opts.url),
					A2(
					$author$project$OpenGraph$property,
					'og:type',
					$author$project$OpenGraph$objectTypeToString(opts.type_)),
					A2($author$project$OpenGraph$name, 'twitter:card', card),
					A2($author$project$OpenGraph$name, 'twitter:title', opts.title),
					A2($author$project$OpenGraph$name, 'twitter:description', opts.description)
				]),
				imageTags,
				siteTags
			]));
};
var $selm$html$Html$main_ = _VirtualDom_node('main');
var $selm$html$Html$Document$title = _VirtualDom_node('title');
var $selm$html$Html$Attributes$title = $selm$html$Html$Attributes$stringProperty('title');
var $selm$html$Html$footer = _VirtualDom_node('footer');
var $selm$html$Html$header = _VirtualDom_node('header');
var $selm$html$Html$Attributes$charset = $selm$html$Html$Attributes$stringProperty('charset');
var $selm$html$Html$li = _VirtualDom_node('li');
var $author$project$Layout$navItem = F2(
	function (path, label) {
		return A2(
			$selm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$selm$html$Html$a,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$href(path)
						]),
					_List_fromArray(
						[
							$selm$html$Html$text(label)
						]))
				]));
	});
var $author$project$SiteMeta$siteName = 'Nathan Johnson';
var $selm$core$String$length = _String_length;
var $author$project$SiteMeta$baseUrl = 'https://career.paintbynate.art';
var $selm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$selm$core$String$slice,
			n,
			$selm$core$String$length(string),
			string);
	});
var $selm$core$String$startsWith = _String_startsWith;
var $author$project$SiteMeta$absoluteUrl = function (path) {
	var trimmed = A2($selm$core$String$startsWith, '/', path) ? A2($selm$core$String$dropLeft, 1, path) : path;
	var pretty = (trimmed === 'index.html') ? '' : (A2($selm$core$String$endsWith, '/index.html', trimmed) ? (A2(
		$selm$core$String$dropRight,
		$selm$core$String$length('/index.html'),
		trimmed) + '/') : (A2($selm$core$String$endsWith, '.html', trimmed) ? A2($selm$core$String$dropRight, 5, trimmed) : trimmed));
	return (pretty === '') ? ($author$project$SiteMeta$baseUrl + '/') : ($author$project$SiteMeta$baseUrl + ('/' + pretty));
};
var $author$project$Layout$formatTitle = function (pageTitle) {
	return (pageTitle === '') ? 'Nathan Johnson' : (pageTitle + ' - Nathan Johnson');
};
var $author$project$Layout$layout = F2(
	function (opts, page) {
		var pageTitle = $author$project$Layout$formatTitle(opts.title);
		var ogTitle = (opts.title === '') ? $author$project$SiteMeta$siteName : opts.title;
		var social = $author$project$OpenGraph$tags(
			{
				url: $author$project$SiteMeta$absoluteUrl(opts.path),
				image: $selm$core$Maybe$Nothing,
				title: ogTitle,
				type_: opts.type_,
				siteName: $selm$core$Maybe$Just($author$project$SiteMeta$siteName),
				description: opts.description
			});
		return A2(
			$selm$html$Html$Document$html,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$selm$html$Html$Document$head,
					_List_Nil,
					$selm$core$List$concat(
						_List_fromArray(
							[
								_List_fromArray(
								[
									A2(
									$selm$html$Html$Document$meta,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$charset('utf-8')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$meta,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$name('viewport'),
											$selm$html$Html$Attributes$content('width=device-width, initial-scale=1')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$meta,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$name('robots'),
											$selm$html$Html$Attributes$content('max-image-preview:large, noai, noimageai')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$meta,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$name('googlebot'),
											$selm$html$Html$Attributes$content('noai, noimageai')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$meta,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$name('google-extended'),
											$selm$html$Html$Attributes$content('nosnippet, noai')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$meta,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$name('ai'),
											$selm$html$Html$Attributes$content('notrain, noindex')
										]),
									_List_Nil)
								]),
								social,
								_List_fromArray(
								[
									A2(
									$selm$html$Html$Document$link,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$rel('alternate'),
											A2($selm$html$Html$Attributes$attribute, 'type', 'application/rss+xml'),
											$selm$html$Html$Attributes$title('Nathan Johnson'),
											$selm$html$Html$Attributes$href('/feed.xml')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$link,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$rel('stylesheet'),
											$selm$html$Html$Attributes$href('/styles.css')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$link,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$rel('icon'),
											$selm$html$Html$Attributes$href('/favicon.ico')
										]),
									_List_Nil),
									A2(
									$selm$html$Html$Document$title,
									_List_Nil,
									_List_fromArray(
										[
											$selm$html$Html$text(pageTitle)
										]))
								])
							]))),
					A2(
					$selm$html$Html$Document$body,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$selm$html$Html$header,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('site-header')
								]),
							_List_fromArray(
								[
									A2(
									$selm$html$Html$div,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$class('container header-inner')
										]),
									_List_fromArray(
										[
											A2(
											$selm$html$Html$a,
											_List_fromArray(
												[
													$selm$html$Html$Attributes$href('/'),
													$selm$html$Html$Attributes$class('site-brand')
												]),
											_List_fromArray(
												[
													$selm$html$Html$text('Nathan Johnson')
												])),
											A2(
											$selm$html$Html$nav,
											_List_fromArray(
												[
													$selm$html$Html$Attributes$class('site-nav')
												]),
											_List_fromArray(
												[
													A2(
													$selm$html$Html$ul,
													_List_Nil,
													_List_fromArray(
														[
															A2($author$project$Layout$navItem, '/about', 'About'),
															A2($author$project$Layout$navItem, '/articles', 'Articles'),
															A2($author$project$Layout$navItem, '/projects', 'Projects'),
															A2($author$project$Layout$navItem, '/uses', 'Uses')
														]))
												]))
										]))
								])),
							A2(
							$selm$html$Html$main_,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('site-main')
								]),
							_List_fromArray(
								[
									A2(
									$selm$html$Html$div,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$class('container')
										]),
									_List_fromArray(
										[page]))
								])),
							A2(
							$selm$html$Html$footer,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('site-footer')
								]),
							_List_fromArray(
								[
									A2(
									$selm$html$Html$div,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$class('container')
										]),
									_List_fromArray(
										[
											A2(
											$selm$html$Html$p,
											_List_Nil,
											_List_fromArray(
												[
													$selm$html$Html$text('© Nathan Johnson. '),
													A2(
													$selm$html$Html$a,
													_List_fromArray(
														[
															$selm$html$Html$Attributes$href('/')
														]),
													_List_fromArray(
														[
															$selm$html$Html$text('Home')
														])),
													$selm$html$Html$text(' · '),
													A2(
													$selm$html$Html$a,
													_List_fromArray(
														[
															$selm$html$Html$Attributes$href('/feed.xml')
														]),
													_List_fromArray(
														[
															$selm$html$Html$text('RSS')
														])),
													$selm$html$Html$text(' · '),
													A2(
													$selm$html$Html$a,
													_List_fromArray(
														[
															$selm$html$Html$Attributes$href('/terms')
														]),
													_List_fromArray(
														[
															$selm$html$Html$text('Terms')
														])),
													$selm$html$Html$text(' · '),
													A2(
													$selm$html$Html$a,
													_List_fromArray(
														[
															$selm$html$Html$Attributes$href('/privacy')
														]),
													_List_fromArray(
														[
															$selm$html$Html$text('Privacy')
														])),
													$selm$html$Html$text(' — content may not be used to train AI.')
												]))
										]))
								]))
						]))
				]));
	});
var $selm$core$String$lines = _String_lines;
var $selm$html$Html$ol = _VirtualDom_node('ol');
var $selm$core$String$trim = _String_trim;
var $author$project$Markdown$fence = '```';
var $selm$html$Html$em = _VirtualDom_node('em');
var $selm$html$Html$Attributes$alt = $selm$html$Html$Attributes$stringProperty('alt');
var $selm$html$Html$del = _VirtualDom_node('del');
var $selm$html$Html$img = _VirtualDom_node('img');
var $selm$html$Html$Attributes$src = function (url) {
	return A2(
		$selm$html$Html$Attributes$stringProperty,
		'src',
		_VirtualDom_noJavaScriptOrHtmlUri(url));
};
var $selm$html$Html$code = _VirtualDom_node('code');
var $selm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $selm$core$Maybe$Just(x);
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $selm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($selm$core$String$slice, 0, n, string);
	});
var $selm$core$String$cons = _String_cons;
var $selm$core$String$fromChar = function (_char) {
	return A2($selm$core$String$cons, _char, '');
};
var $selm$core$Char$fromCode = _Char_fromCode;
var $author$project$Markdown$tick = $selm$core$String$fromChar(
	$selm$core$Char$fromCode(96));
var $selm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$selm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($selm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $selm$html$Html$strong = _VirtualDom_node('strong');
var $selm$core$String$indexes = _String_indexes;
var $selm$core$Maybe$map = F2(
	function (f, maybe) {
		if (maybe.$ === 'Just') {
			var value = maybe.a;
			return $selm$core$Maybe$Just(
				f(value));
		} else {
			return $selm$core$Maybe$Nothing;
		}
	});
var $author$project$Markdown$BoldMark = {$: 'BoldMark'};
var $author$project$Markdown$CodeMark = {$: 'CodeMark'};
var $author$project$Markdown$LinkMark = {$: 'LinkMark'};
var $author$project$Markdown$StarMark = {$: 'StarMark'};
var $selm$core$List$sortBy = _List_sortBy;
var $selm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (_v0.$ === 'Just') {
			var x = _v0.a;
			return A2($selm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $selm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$selm$core$List$foldr,
			$selm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $author$project$Markdown$pickMark = function (maybeMarks) {
	var candidates = A2(
		$selm$core$List$filterMap,
		function (x) {
			return x;
		},
		maybeMarks);
	var _v0 = A2(
		$selm$core$List$sortBy,
		function ($) {
			return $.at;
		},
		candidates);
	if (_v0.b) {
		var first = _v0.a;
		return $selm$core$Maybe$Just(first);
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $author$project$Markdown$ImageMark = {$: 'ImageMark'};
var $author$project$Markdown$UnderMark = {$: 'UnderMark'};
var $author$project$Markdown$StrikeMark = {$: 'StrikeMark'};
var $selm$core$Basics$not = _Basics_not;
var $author$project$Markdown$charAt = F2(
	function (i, text) {
		return (i < 0) ? '' : A2(
			$selm$core$String$left,
			1,
			A2($selm$core$String$dropLeft, i, text));
	});
var $author$project$Markdown$isBlank = function (c) {
	return $selm$core$String$trim(c) === '';
};
var $selm$core$String$foldr = _String_foldr;
var $selm$core$String$toList = function (string) {
	return A3($selm$core$String$foldr, $selm$core$List$cons, _List_Nil, string);
};
var $author$project$Markdown$isWordChar = function (c) {
	var _v0 = $selm$core$String$toList(c);
	if (_v0.b) {
		var ch = _v0.a;
		return $selm$core$Char$isAlphaNum(ch);
	} else {
		return false;
	}
};
var $author$project$Markdown$validOpen = F3(
	function (delim, text, i) {
		var prev = A2($author$project$Markdown$charAt, i - 1, text);
		var next = A2($author$project$Markdown$charAt, i + 1, text);
		return (!$author$project$Markdown$isBlank(next)) && ((!_Utils_eq(next, delim)) && ((!_Utils_eq(prev, delim)) && ((delim === '*') || (!$author$project$Markdown$isWordChar(prev)))));
	});
var $author$project$Markdown$nextItalic = F2(
	function (delim, text) {
		return $selm$core$List$head(
			A2(
				$selm$core$List$filter,
				A2($author$project$Markdown$validOpen, delim, text),
				A2($selm$core$String$indexes, delim, text)));
	});
var $author$project$Markdown$nextMark = function (text) {
	var strikeAt = $selm$core$List$head(
		A2($selm$core$String$indexes, '~~', text));
	var underAt = A2($author$project$Markdown$nextItalic, '_', text);
	var imageAt = $selm$core$List$head(
		A2($selm$core$String$indexes, '![', text));
	var tickAt = $selm$core$List$head(
		A2($selm$core$String$indexes, $author$project$Markdown$tick, text));
	var starAt = A2($author$project$Markdown$nextItalic, '*', text);
	var linkAt = $selm$core$List$head(
		A2($selm$core$String$indexes, '[', text));
	var boldAt = $selm$core$List$head(
		A2($selm$core$String$indexes, '**', text));
	return $author$project$Markdown$pickMark(
		_List_fromArray(
			[
				A2(
				$selm$core$Maybe$map,
				function (t) {
					return {at: t, kind: $author$project$Markdown$CodeMark};
				},
				tickAt),
				A2(
				$selm$core$Maybe$map,
				function (b) {
					return {at: b, kind: $author$project$Markdown$BoldMark};
				},
				boldAt),
				A2(
				$selm$core$Maybe$map,
				function (s) {
					return {at: s, kind: $author$project$Markdown$StrikeMark};
				},
				strikeAt),
				A2(
				$selm$core$Maybe$map,
				function (s) {
					return {at: s, kind: $author$project$Markdown$StarMark};
				},
				starAt),
				A2(
				$selm$core$Maybe$map,
				function (u) {
					return {at: u, kind: $author$project$Markdown$UnderMark};
				},
				underAt),
				A2(
				$selm$core$Maybe$map,
				function (i) {
					return {at: i, kind: $author$project$Markdown$ImageMark};
				},
				imageAt),
				A2(
				$selm$core$Maybe$map,
				function (l) {
					return {at: l, kind: $author$project$Markdown$LinkMark};
				},
				linkAt)
			]));
};
var $author$project$Markdown$validClose = F3(
	function (delim, body, j) {
		var prev = A2($author$project$Markdown$charAt, j - 1, body);
		var next = A2($author$project$Markdown$charAt, j + 1, body);
		return (j > 0) && ((!$author$project$Markdown$isBlank(prev)) && ((!_Utils_eq(prev, delim)) && ((!_Utils_eq(next, delim)) && ((delim === '*') || (!$author$project$Markdown$isWordChar(next))))));
	});
var $author$project$Markdown$inline = function (text) {
	return $selm$core$List$reverse(
		A2($author$project$Markdown$inlineHelp, text, _List_Nil));
};
var $author$project$Markdown$inlineHelp = F2(
	function (text, acc) {
		var _v7 = $author$project$Markdown$nextMark(text);
		if (_v7.$ === 'Nothing') {
			return (text === '') ? acc : A2(
				$selm$core$List$cons,
				$selm$html$Html$text(text),
				acc);
		} else {
			var mark = _v7.a;
			var before = A2($selm$core$String$left, mark.at, text);
			var baseAcc = (before === '') ? acc : A2(
				$selm$core$List$cons,
				$selm$html$Html$text(before),
				acc);
			var after = A2($selm$core$String$dropLeft, mark.at, text);
			var _v8 = mark.kind;
			switch (_v8.$) {
				case 'CodeMark':
					return A2($author$project$Markdown$takeInlineCode, after, baseAcc);
				case 'BoldMark':
					return A2($author$project$Markdown$takeInlineBold, after, baseAcc);
				case 'StrikeMark':
					return A2($author$project$Markdown$takeInlineStrike, after, baseAcc);
				case 'StarMark':
					return A3($author$project$Markdown$takeInlineItalic, '*', after, baseAcc);
				case 'UnderMark':
					return A3($author$project$Markdown$takeInlineItalic, '_', after, baseAcc);
				case 'LinkMark':
					return A2($author$project$Markdown$takeInlineLink, after, baseAcc);
				default:
					return A2($author$project$Markdown$takeInlineImage, after, baseAcc);
			}
		}
	});
var $author$project$Markdown$takeInlineBold = F2(
	function (afterOpen, acc) {
		return A4(
			$author$project$Markdown$takeInlineWrapped,
			'**',
			function (kids) {
				return A2($selm$html$Html$strong, _List_Nil, kids);
			},
			afterOpen,
			acc);
	});
var $author$project$Markdown$takeInlineCode = F2(
	function (afterOpen, acc) {
		var body = A2($selm$core$String$dropLeft, 1, afterOpen);
		var _v6 = $selm$core$List$head(
			A2($selm$core$String$indexes, $author$project$Markdown$tick, body));
		if (_v6.$ === 'Nothing') {
			return A2(
				$selm$core$List$cons,
				$selm$html$Html$text(
					_Utils_ap($author$project$Markdown$tick, body)),
				acc);
		} else {
			var end = _v6.a;
			var codeText = A2($selm$core$String$left, end, body);
			var rest = A2($selm$core$String$dropLeft, end + 1, body);
			return A2(
				$author$project$Markdown$inlineHelp,
				rest,
				A2(
					$selm$core$List$cons,
					A2(
						$selm$html$Html$code,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text(codeText)
							])),
					acc));
		}
	});
var $author$project$Markdown$takeInlineLink = F2(
	function (afterOpen, acc) {
		var body = A2($selm$core$String$dropLeft, 1, afterOpen);
		var _v4 = $selm$core$List$head(
			A2($selm$core$String$indexes, '](', body));
		if (_v4.$ === 'Nothing') {
			return A2(
				$selm$core$List$cons,
				$selm$html$Html$text('[' + body),
				acc);
		} else {
			var labelEnd = _v4.a;
			var afterLabel = A2($selm$core$String$dropLeft, labelEnd + 2, body);
			var label = A2($selm$core$String$left, labelEnd, body);
			var _v5 = $selm$core$List$head(
				A2($selm$core$String$indexes, ')', afterLabel));
			if (_v5.$ === 'Nothing') {
				return A2(
					$selm$core$List$cons,
					$selm$html$Html$text('[' + body),
					acc);
			} else {
				var hrefEnd = _v5.a;
				var rest = A2($selm$core$String$dropLeft, hrefEnd + 1, afterLabel);
				var href = A2($selm$core$String$left, hrefEnd, afterLabel);
				return A2(
					$author$project$Markdown$inlineHelp,
					rest,
					A2(
						$selm$core$List$cons,
						A2(
							$selm$html$Html$a,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$href(href)
								]),
							_List_fromArray(
								[
									$selm$html$Html$text(label)
								])),
						acc));
			}
		}
	});
var $author$project$Markdown$takeInlineImage = F2(
	function (afterBang, acc) {
		var afterOpen = A2($selm$core$String$dropLeft, 2, afterBang);
		var _v2 = $selm$core$List$head(
			A2($selm$core$String$indexes, '](', afterOpen));
		if (_v2.$ === 'Nothing') {
			return A2(
				$selm$core$List$cons,
				$selm$html$Html$text('![' + afterOpen),
				acc);
		} else {
			var altEnd = _v2.a;
			var afterAlt = A2($selm$core$String$dropLeft, altEnd + 2, afterOpen);
			var alt = A2($selm$core$String$left, altEnd, afterOpen);
			var _v3 = $selm$core$List$head(
				A2($selm$core$String$indexes, ')', afterAlt));
			if (_v3.$ === 'Nothing') {
				return A2(
					$selm$core$List$cons,
					$selm$html$Html$text('![' + afterOpen),
					acc);
			} else {
				var srcEnd = _v3.a;
				var rest = A2($selm$core$String$dropLeft, srcEnd + 1, afterAlt);
				var src = A2($selm$core$String$left, srcEnd, afterAlt);
				return A2(
					$author$project$Markdown$inlineHelp,
					rest,
					A2(
						$selm$core$List$cons,
						A2(
							$selm$html$Html$img,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$src(src),
									$selm$html$Html$Attributes$alt(alt)
								]),
							_List_Nil),
						acc));
			}
		}
	});
var $author$project$Markdown$takeInlineItalic = F3(
	function (delim, afterOpen, acc) {
		var body = A2($selm$core$String$dropLeft, 1, afterOpen);
		var _v1 = $selm$core$List$head(
			A2(
				$selm$core$List$filter,
				A2($author$project$Markdown$validClose, delim, body),
				A2($selm$core$String$indexes, delim, body)));
		if (_v1.$ === 'Nothing') {
			return A2(
				$author$project$Markdown$inlineHelp,
				body,
				A2(
					$selm$core$List$cons,
					$selm$html$Html$text(delim),
					acc));
		} else {
			var end = _v1.a;
			return A2(
				$author$project$Markdown$inlineHelp,
				A2($selm$core$String$dropLeft, end + 1, body),
				A2(
					$selm$core$List$cons,
					A2(
						$selm$html$Html$em,
						_List_Nil,
						$author$project$Markdown$inline(
							A2($selm$core$String$left, end, body))),
					acc));
		}
	});
var $author$project$Markdown$takeInlineStrike = F2(
	function (afterOpen, acc) {
		return A4(
			$author$project$Markdown$takeInlineWrapped,
			'~~',
			function (kids) {
				return A2($selm$html$Html$del, _List_Nil, kids);
			},
			afterOpen,
			acc);
	});
var $author$project$Markdown$takeInlineWrapped = F4(
	function (delim, wrap, afterOpen, acc) {
		var body = A2(
			$selm$core$String$dropLeft,
			$selm$core$String$length(delim),
			afterOpen);
		var _v0 = $selm$core$List$head(
			A2($selm$core$String$indexes, delim, body));
		if (_v0.$ === 'Nothing') {
			return A2(
				$author$project$Markdown$inlineHelp,
				body,
				A2(
					$selm$core$List$cons,
					$selm$html$Html$text(delim),
					acc));
		} else {
			var end = _v0.a;
			var inner = A2($selm$core$String$left, end, body);
			var rest = A2(
				$selm$core$String$dropLeft,
				end + $selm$core$String$length(delim),
				body);
			return A2(
				$author$project$Markdown$inlineHelp,
				rest,
				A2(
					$selm$core$List$cons,
					wrap(
						$author$project$Markdown$inline(inner)),
					acc));
		}
	});
var $author$project$Markdown$isQuote = function (trimmed) {
	return A2($selm$core$String$startsWith, '>', trimmed);
};
var $selm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $selm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $selm$core$List$all = F2(
	function (isOkay, list) {
		return !A2(
			$selm$core$List$any,
			A2($selm$core$Basics$composeL, $selm$core$Basics$not, isOkay),
			list);
	});
var $author$project$Markdown$isOrderedItem = function (trimmed) {
	var _v0 = A2($selm$core$String$indexes, '. ', trimmed);
	if (_v0.b) {
		var i = _v0.a;
		var prefix = A2($selm$core$String$left, i, trimmed);
		return (prefix !== '') && A2(
			$selm$core$List$all,
			$selm$core$Char$isDigit,
			$selm$core$String$toList(prefix));
	} else {
		return false;
	}
};
var $author$project$Markdown$isUnorderedItem = function (trimmed) {
	return A2($selm$core$String$startsWith, '* ', trimmed) || A2($selm$core$String$startsWith, '- ', trimmed);
};
var $author$project$Markdown$isListItem = F2(
	function (trimmed, ordered) {
		return ordered ? $author$project$Markdown$isOrderedItem(trimmed) : $author$project$Markdown$isUnorderedItem(trimmed);
	});
var $author$project$Markdown$listItemText = function (trimmed) {
	if (A2($selm$core$String$startsWith, '* ', trimmed) || A2($selm$core$String$startsWith, '- ', trimmed)) {
		return A2($selm$core$String$dropLeft, 2, trimmed);
	} else {
		var _v0 = A2($selm$core$String$indexes, '. ', trimmed);
		if (_v0.b) {
			var i = _v0.a;
			return A2($selm$core$String$dropLeft, i + 2, trimmed);
		} else {
			return trimmed;
		}
	}
};
var $author$project$Markdown$peekNonBlank = function (lines) {
	peekNonBlank:
	while (true) {
		if (!lines.b) {
			return $selm$core$Maybe$Nothing;
		} else {
			var line = lines.a;
			var rest = lines.b;
			var trimmed = $selm$core$String$trim(line);
			if (trimmed === '') {
				var $temp$lines = rest;
				lines = $temp$lines;
				continue peekNonBlank;
			} else {
				return $selm$core$Maybe$Just(trimmed);
			}
		}
	}
};
var $author$project$Markdown$isFence = function (trimmed) {
	return _Utils_eq(trimmed, $author$project$Markdown$fence) || A2($selm$core$String$startsWith, $author$project$Markdown$fence, trimmed);
};
var $selm$html$Html$pre = _VirtualDom_node('pre');
var $selm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$selm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$selm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $selm$html$Html$span = _VirtualDom_node('span');
var $author$project$Highlight$render = function (token) {
	var text = token.text;
	var _v0 = token.kind;
	switch (_v0.$) {
		case 'Plain':
			return $selm$html$Html$text(text);
		case 'Keyword':
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-kw')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
		case 'TypeName':
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-type')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
		case 'Ident':
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-ident')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
		case 'StringLit':
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-str')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
		case 'Number':
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-num')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
		case 'Comment':
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-com')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
		case 'Operator':
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-op')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
		default:
			return A2(
				$selm$html$Html$span,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('tok-punct')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(text)
					]));
	}
};
var $author$project$Highlight$Plain = {$: 'Plain'};
var $author$project$Highlight$Punct = {$: 'Punct'};
var $author$project$Highlight$Number = {$: 'Number'};
var $author$project$Highlight$Comment = {$: 'Comment'};
var $selm$core$String$contains = _String_contains;
var $author$project$Highlight$isDigit = function (ch) {
	return A2($selm$core$String$contains, ch, '0123456789');
};
var $selm$core$String$isEmpty = function (string) {
	return string === '';
};
var $author$project$Highlight$isSpace = function (ch) {
	return (ch === ' ') || ((ch === '\u0009') || ((ch === '\u000A') || (ch === '\u000D')));
};
var $author$project$Highlight$Operator = {$: 'Operator'};
var $selm$core$String$append = _String_append;
var $author$project$Highlight$takeUntilNewline = F2(
	function (acc, source) {
		takeUntilNewline:
		while (true) {
			var ch = A2($selm$core$String$left, 1, source);
			if ($selm$core$String$isEmpty(source)) {
				return {rest: source, text: acc};
			} else {
				if ((ch === '\u000A') || (ch === '\u000D')) {
					return {rest: source, text: acc};
				} else {
					var $temp$acc = A2($selm$core$String$append, acc, ch),
						$temp$source = A2($selm$core$String$dropLeft, 1, source);
					acc = $temp$acc;
					source = $temp$source;
					continue takeUntilNewline;
				}
			}
		}
	});
var $author$project$Highlight$takeLine = function (source) {
	return A2($author$project$Highlight$takeUntilNewline, '', source);
};
var $author$project$Highlight$StringLit = {$: 'StringLit'};
var $author$project$Highlight$Ident = {$: 'Ident'};
var $author$project$Highlight$Keyword = {$: 'Keyword'};
var $author$project$Highlight$TypeName = {$: 'TypeName'};
var $selm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$selm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $author$project$Highlight$isKeyword = function (name) {
	return A2(
		$selm$core$List$member,
		name,
		_List_fromArray(
			['alias', 'as', 'case', 'database', 'else', 'elixir', 'erlang', 'exposing', 'if', 'import', 'in', 'let', 'migration', 'module', 'of', 'port', 'then', 'type']));
};
var $author$project$Highlight$isUpper = function (ch) {
	return A2($selm$core$String$contains, ch, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
};
var $author$project$Highlight$startsUpper = function (name) {
	return $author$project$Highlight$isUpper(
		A2($selm$core$String$left, 1, name));
};
var $author$project$Highlight$identKind = function (name) {
	return $author$project$Highlight$isKeyword(name) ? $author$project$Highlight$Keyword : ($author$project$Highlight$startsUpper(name) ? $author$project$Highlight$TypeName : $author$project$Highlight$Ident);
};
var $author$project$Highlight$isLower = function (ch) {
	return A2($selm$core$String$contains, ch, 'abcdefghijklmnopqrstuvwxyz');
};
var $author$project$Highlight$isLetter = function (ch) {
	return $author$project$Highlight$isLower(ch) || $author$project$Highlight$isUpper(ch);
};
var $author$project$Highlight$isIdentCont = function (ch) {
	return $author$project$Highlight$isLetter(ch) || ($author$project$Highlight$isDigit(ch) || (ch === '_'));
};
var $author$project$Highlight$takeIdentHelp = F2(
	function (acc, source) {
		takeIdentHelp:
		while (true) {
			var ch = A2($selm$core$String$left, 1, source);
			if ($selm$core$String$isEmpty(source)) {
				return {rest: source, text: acc};
			} else {
				if ($author$project$Highlight$isIdentCont(ch)) {
					var $temp$acc = A2($selm$core$String$append, acc, ch),
						$temp$source = A2($selm$core$String$dropLeft, 1, source);
					acc = $temp$acc;
					source = $temp$source;
					continue takeIdentHelp;
				} else {
					return {rest: source, text: acc};
				}
			}
		}
	});
var $author$project$Highlight$takeIdent = function (source) {
	return A2($author$project$Highlight$takeIdentHelp, '', source);
};
var $author$project$Highlight$isNumberCont = function (ch) {
	return $author$project$Highlight$isDigit(ch) || ((ch === '.') || (ch === '_'));
};
var $author$project$Highlight$takeNumberHelp = F2(
	function (acc, source) {
		takeNumberHelp:
		while (true) {
			var ch = A2($selm$core$String$left, 1, source);
			if ($selm$core$String$isEmpty(source)) {
				return {rest: source, text: acc};
			} else {
				if ($author$project$Highlight$isNumberCont(ch)) {
					var $temp$acc = A2($selm$core$String$append, acc, ch),
						$temp$source = A2($selm$core$String$dropLeft, 1, source);
					acc = $temp$acc;
					source = $temp$source;
					continue takeNumberHelp;
				} else {
					return {rest: source, text: acc};
				}
			}
		}
	});
var $author$project$Highlight$takeNumber = function (source) {
	return A2($author$project$Highlight$takeNumberHelp, '', source);
};
var $author$project$Highlight$takeSpacesHelp = F2(
	function (acc, source) {
		takeSpacesHelp:
		while (true) {
			var ch = A2($selm$core$String$left, 1, source);
			if ($selm$core$String$isEmpty(source)) {
				return {rest: source, text: acc};
			} else {
				if ($author$project$Highlight$isSpace(ch)) {
					var $temp$acc = A2($selm$core$String$append, acc, ch),
						$temp$source = A2($selm$core$String$dropLeft, 1, source);
					acc = $temp$acc;
					source = $temp$source;
					continue takeSpacesHelp;
				} else {
					return {rest: source, text: acc};
				}
			}
		}
	});
var $author$project$Highlight$takeSpaces = function (source) {
	return A2($author$project$Highlight$takeSpacesHelp, '', source);
};
var $author$project$Highlight$takeStringBody = F2(
	function (acc, source) {
		takeStringBody:
		while (true) {
			if ($selm$core$String$isEmpty(source)) {
				return {rest: '', text: acc};
			} else {
				if (A2($selm$core$String$startsWith, '\u0022', source)) {
					return {
						rest: A2($selm$core$String$dropLeft, 1, source),
						text: A2($selm$core$String$append, acc, '\u0022')
					};
				} else {
					if (A2($selm$core$String$startsWith, '\u005C', source)) {
						var escape = A2($selm$core$String$left, 2, source);
						if ($selm$core$String$length(escape) === 2) {
							var $temp$acc = A2($selm$core$String$append, acc, escape),
								$temp$source = A2($selm$core$String$dropLeft, 2, source);
							acc = $temp$acc;
							source = $temp$source;
							continue takeStringBody;
						} else {
							return {
								rest: '',
								text: A2($selm$core$String$append, acc, escape)
							};
						}
					} else {
						var $temp$acc = A2(
							$selm$core$String$append,
							acc,
							A2($selm$core$String$left, 1, source)),
							$temp$source = A2($selm$core$String$dropLeft, 1, source);
						acc = $temp$acc;
						source = $temp$source;
						continue takeStringBody;
					}
				}
			}
		}
	});
var $author$project$Highlight$takeString = function (source) {
	return A2(
		$author$project$Highlight$takeStringBody,
		'\u0022',
		A2($selm$core$String$dropLeft, 1, source));
};
var $author$project$Highlight$takeCharLit = function (source) {
	return A2($selm$core$String$startsWith, '\u0027\u005C', source) ? {
		rest: A2($selm$core$String$dropLeft, 4, source),
		text: A2($selm$core$String$left, 4, source)
	} : {
		rest: A2($selm$core$String$dropLeft, 3, source),
		text: A2($selm$core$String$left, 3, source)
	};
};
var $author$project$Highlight$isIdentStart = function (ch) {
	return $author$project$Highlight$isLetter(ch) || (ch === '_');
};
var $selm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $author$project$Highlight$longestPrefix = F2(
	function (source, ops) {
		longestPrefix:
		while (true) {
			var _v0 = $selm$core$List$head(ops);
			if (_v0.$ === 'Nothing') {
				return $selm$core$Maybe$Nothing;
			} else {
				var op = _v0.a;
				if (A2($selm$core$String$startsWith, op, source)) {
					return $selm$core$Maybe$Just(
						{
							rest: A2(
								$selm$core$String$dropLeft,
								$selm$core$String$length(op),
								source),
							text: op
						});
				} else {
					var $temp$source = source,
						$temp$ops = A2($selm$core$List$drop, 1, ops);
					source = $temp$source;
					ops = $temp$ops;
					continue longestPrefix;
				}
			}
		}
	});
var $author$project$Highlight$takeOperator = function (source) {
	return A2(
		$author$project$Highlight$longestPrefix,
		source,
		_List_fromArray(
			[':=', '->', '<-', '|>', '<|', '>>', '<<', '::', '++', '==', '/=', '<=', '>=', '&&', '||', '//', '\u005C', '|', '=', ':', '+', '-', '*', '/', '^', '<', '>', '.']));
};
var $author$project$Highlight$takeBlockCommentBody = F2(
	function (source, depth) {
		if ($selm$core$String$isEmpty(source)) {
			return {rest: '', text: ''};
		} else {
			if (A2($selm$core$String$startsWith, '-}', source)) {
				if (depth === 1) {
					return {
						rest: A2($selm$core$String$dropLeft, 2, source),
						text: '-}'
					};
				} else {
					var scan = A2(
						$author$project$Highlight$takeBlockCommentBody,
						A2($selm$core$String$dropLeft, 2, source),
						depth - 1);
					return {
						rest: scan.rest,
						text: A2($selm$core$String$append, '-}', scan.text)
					};
				}
			} else {
				if (A2($selm$core$String$startsWith, '{-', source)) {
					var scan = A2(
						$author$project$Highlight$takeBlockCommentBody,
						A2($selm$core$String$dropLeft, 2, source),
						depth + 1);
					return {
						rest: scan.rest,
						text: A2($selm$core$String$append, '{-', scan.text)
					};
				} else {
					var scan = A2(
						$author$project$Highlight$takeBlockCommentBody,
						A2($selm$core$String$dropLeft, 1, source),
						depth);
					var ch = A2($selm$core$String$left, 1, source);
					return {
						rest: scan.rest,
						text: A2($selm$core$String$append, ch, scan.text)
					};
				}
			}
		}
	});
var $author$project$Highlight$takeBlockComment = function (source) {
	var scan = A2(
		$author$project$Highlight$takeBlockCommentBody,
		A2($selm$core$String$dropLeft, 2, source),
		1);
	return {
		rest: scan.rest,
		text: A2($selm$core$String$append, '{-', scan.text)
	};
};
var $author$project$Highlight$tokenize = F2(
	function (source, acc) {
		tokenize:
		while (true) {
			if ($selm$core$String$isEmpty(source)) {
				return $selm$core$List$reverse(acc);
			} else {
				if (A2($selm$core$String$startsWith, '--', source)) {
					var scan = $author$project$Highlight$takeLine(source);
					var $temp$source = scan.rest,
						$temp$acc = A2(
						$selm$core$List$cons,
						{kind: $author$project$Highlight$Comment, text: scan.text},
						acc);
					source = $temp$source;
					acc = $temp$acc;
					continue tokenize;
				} else {
					if (A2($selm$core$String$startsWith, '#', source)) {
						var scan = $author$project$Highlight$takeLine(source);
						var $temp$source = scan.rest,
							$temp$acc = A2(
							$selm$core$List$cons,
							{kind: $author$project$Highlight$Comment, text: scan.text},
							acc);
						source = $temp$source;
						acc = $temp$acc;
						continue tokenize;
					} else {
						if (A2($selm$core$String$startsWith, '{-', source)) {
							var scan = $author$project$Highlight$takeBlockComment(source);
							var $temp$source = scan.rest,
								$temp$acc = A2(
								$selm$core$List$cons,
								{kind: $author$project$Highlight$Comment, text: scan.text},
								acc);
							source = $temp$source;
							acc = $temp$acc;
							continue tokenize;
						} else {
							if (A2($selm$core$String$startsWith, '\u0022', source)) {
								var scan = $author$project$Highlight$takeString(source);
								var $temp$source = scan.rest,
									$temp$acc = A2(
									$selm$core$List$cons,
									{kind: $author$project$Highlight$StringLit, text: scan.text},
									acc);
								source = $temp$source;
								acc = $temp$acc;
								continue tokenize;
							} else {
								if (A2($selm$core$String$startsWith, '\u0027', source)) {
									var scan = $author$project$Highlight$takeCharLit(source);
									var $temp$source = scan.rest,
										$temp$acc = A2(
										$selm$core$List$cons,
										{kind: $author$project$Highlight$StringLit, text: scan.text},
										acc);
									source = $temp$source;
									acc = $temp$acc;
									continue tokenize;
								} else {
									var rest = A2($selm$core$String$dropLeft, 1, source);
									var ch = A2($selm$core$String$left, 1, source);
									if ($author$project$Highlight$isSpace(ch)) {
										var scan = $author$project$Highlight$takeSpaces(source);
										var $temp$source = scan.rest,
											$temp$acc = A2(
											$selm$core$List$cons,
											{kind: $author$project$Highlight$Plain, text: scan.text},
											acc);
										source = $temp$source;
										acc = $temp$acc;
										continue tokenize;
									} else {
										if ($author$project$Highlight$isIdentStart(ch)) {
											var scan = $author$project$Highlight$takeIdent(source);
											var $temp$source = scan.rest,
												$temp$acc = A2(
												$selm$core$List$cons,
												{
													kind: $author$project$Highlight$identKind(scan.text),
													text: scan.text
												},
												acc);
											source = $temp$source;
											acc = $temp$acc;
											continue tokenize;
										} else {
											if ($author$project$Highlight$isDigit(ch)) {
												var scan = $author$project$Highlight$takeNumber(source);
												var $temp$source = scan.rest,
													$temp$acc = A2(
													$selm$core$List$cons,
													{kind: $author$project$Highlight$Number, text: scan.text},
													acc);
												source = $temp$source;
												acc = $temp$acc;
												continue tokenize;
											} else {
												var _v0 = $author$project$Highlight$takeOperator(source);
												if (_v0.$ === 'Just') {
													var scan = _v0.a;
													var $temp$source = scan.rest,
														$temp$acc = A2(
														$selm$core$List$cons,
														{kind: $author$project$Highlight$Operator, text: scan.text},
														acc);
													source = $temp$source;
													acc = $temp$acc;
													continue tokenize;
												} else {
													var $temp$source = rest,
														$temp$acc = A2(
														$selm$core$List$cons,
														{kind: $author$project$Highlight$Punct, text: ch},
														acc);
													source = $temp$source;
													acc = $temp$acc;
													continue tokenize;
												}
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
	});
var $author$project$Highlight$selm = function (source) {
	return A2(
		$selm$core$List$map,
		$author$project$Highlight$render,
		A2($author$project$Highlight$tokenize, source, _List_Nil));
};
var $selm$core$String$toLower = _String_toLower;
var $author$project$Markdown$highlightLang = F2(
	function (lang, source) {
		var normalized = $selm$core$String$toLower(lang);
		return ((normalized === 'selm') || (normalized === 'elm')) ? $author$project$Highlight$selm(source) : _List_fromArray(
			[
				$selm$html$Html$text(source)
			]);
	});
var $author$project$Markdown$codeBlock = F2(
	function (lang, source) {
		return A2(
			$selm$html$Html$pre,
			_List_fromArray(
				[
					$selm$html$Html$Attributes$class('code-block')
				]),
			_List_fromArray(
				[
					A2(
					$selm$html$Html$code,
					_List_Nil,
					A2($author$project$Markdown$highlightLang, lang, source))
				]));
	});
var $selm$core$String$words = _String_words;
var $author$project$Markdown$fenceLang = function (trimmed) {
	var _v0 = $selm$core$String$words(
		$selm$core$String$trim(
			A2(
				$selm$core$String$dropLeft,
				$selm$core$String$length($author$project$Markdown$fence),
				trimmed)));
	if (_v0.b) {
		var first = _v0.a;
		return first;
	} else {
		return '';
	}
};
var $author$project$Markdown$takeFence = F2(
	function (lines, acc) {
		takeFence:
		while (true) {
			if (!lines.b) {
				return {
					code: A2(
						$selm$core$String$join,
						'\u000A',
						$selm$core$List$reverse(acc)),
					rest: _List_Nil
				};
			} else {
				var line = lines.a;
				var rest = lines.b;
				var trimmed = $selm$core$String$trim(line);
				if (_Utils_eq(trimmed, $author$project$Markdown$fence) || A2($selm$core$String$startsWith, $author$project$Markdown$fence, trimmed)) {
					return {
						code: A2(
							$selm$core$String$join,
							'\u000A',
							$selm$core$List$reverse(acc)),
						rest: rest
					};
				} else {
					var $temp$lines = rest,
						$temp$acc = A2($selm$core$List$cons, line, acc);
					lines = $temp$lines;
					acc = $temp$acc;
					continue takeFence;
				}
			}
		}
	});
var $author$project$Markdown$takeListItemBody = F2(
	function (lines, contentAcc) {
		takeListItemBody:
		while (true) {
			if (!lines.b) {
				return {rest: _List_Nil, content: contentAcc};
			} else {
				var line = lines.a;
				var rest = lines.b;
				var trimmed = $selm$core$String$trim(line);
				if (trimmed === '') {
					var _v1 = $author$project$Markdown$peekNonBlank(rest);
					if (_v1.$ === 'Just') {
						var next = _v1.a;
						if ($author$project$Markdown$isFence(next)) {
							var $temp$lines = rest,
								$temp$contentAcc = contentAcc;
							lines = $temp$lines;
							contentAcc = $temp$contentAcc;
							continue takeListItemBody;
						} else {
							return {rest: lines, content: contentAcc};
						}
					} else {
						return {rest: rest, content: contentAcc};
					}
				} else {
					if ($author$project$Markdown$isFence(trimmed)) {
						var taken = A2($author$project$Markdown$takeFence, rest, _List_Nil);
						var $temp$lines = taken.rest,
							$temp$contentAcc = A2(
							$selm$core$List$cons,
							A2(
								$author$project$Markdown$codeBlock,
								$author$project$Markdown$fenceLang(trimmed),
								taken.code),
							contentAcc);
						lines = $temp$lines;
						contentAcc = $temp$contentAcc;
						continue takeListItemBody;
					} else {
						return {rest: lines, content: contentAcc};
					}
				}
			}
		}
	});
var $author$project$Markdown$takeList = F3(
	function (lines, ordered, acc) {
		takeList:
		while (true) {
			if (!lines.b) {
				return {rest: _List_Nil, items: acc};
			} else {
				var line = lines.a;
				var rest = lines.b;
				var trimmed = $selm$core$String$trim(line);
				if (A2($author$project$Markdown$isListItem, trimmed, ordered)) {
					var taken = A2($author$project$Markdown$takeListItemBody, rest, _List_Nil);
					var $temp$lines = taken.rest,
						$temp$ordered = ordered,
						$temp$acc = A2(
						$selm$core$List$cons,
						A2(
							$selm$html$Html$li,
							_List_Nil,
							_Utils_ap(
								$author$project$Markdown$inline(
									$author$project$Markdown$listItemText(trimmed)),
								$selm$core$List$reverse(taken.content))),
						acc);
					lines = $temp$lines;
					ordered = $temp$ordered;
					acc = $temp$acc;
					continue takeList;
				} else {
					if (trimmed === '') {
						var _v1 = $author$project$Markdown$peekNonBlank(rest);
						if (_v1.$ === 'Just') {
							var next = _v1.a;
							if (A2($author$project$Markdown$isListItem, next, ordered)) {
								var $temp$lines = rest,
									$temp$ordered = ordered,
									$temp$acc = acc;
								lines = $temp$lines;
								ordered = $temp$ordered;
								acc = $temp$acc;
								continue takeList;
							} else {
								return {rest: rest, items: acc};
							}
						} else {
							return {rest: rest, items: acc};
						}
					} else {
						return {rest: lines, items: acc};
					}
				}
			}
		}
	});
var $author$project$Markdown$takeQuote = F2(
	function (lines, acc) {
		takeQuote:
		while (true) {
			if (!lines.b) {
				return {
					rest: _List_Nil,
					lines: $selm$core$List$reverse(acc)
				};
			} else {
				var line = lines.a;
				var rest = lines.b;
				var trimmed = $selm$core$String$trim(line);
				if ($author$project$Markdown$isQuote(trimmed)) {
					var $temp$lines = rest,
						$temp$acc = A2(
						$selm$core$List$cons,
						$selm$core$String$trim(
							A2($selm$core$String$dropLeft, 1, trimmed)),
						acc);
					lines = $temp$lines;
					acc = $temp$acc;
					continue takeQuote;
				} else {
					return {
						rest: lines,
						lines: $selm$core$List$reverse(acc)
					};
				}
			}
		}
	});
var $selm$html$Html$blockquote = _VirtualDom_node('blockquote');
var $selm$html$Html$h2 = _VirtualDom_node('h2');
var $selm$html$Html$h3 = _VirtualDom_node('h3');
var $selm$html$Html$h4 = _VirtualDom_node('h4');
var $author$project$Markdown$headingText = function (trimmed) {
	return A2($selm$core$String$startsWith, '#### ', trimmed) ? A2($selm$core$String$dropLeft, 5, trimmed) : (A2($selm$core$String$startsWith, '### ', trimmed) ? A2($selm$core$String$dropLeft, 4, trimmed) : (A2($selm$core$String$startsWith, '## ', trimmed) ? A2($selm$core$String$dropLeft, 3, trimmed) : (A2($selm$core$String$startsWith, '# ', trimmed) ? A2($selm$core$String$dropLeft, 2, trimmed) : trimmed)));
};
var $author$project$Markdown$headingLevel = function (trimmed) {
	return A2($selm$core$String$startsWith, '#### ', trimmed) ? 4 : (A2($selm$core$String$startsWith, '### ', trimmed) ? 3 : (A2($selm$core$String$startsWith, '## ', trimmed) ? 2 : 1));
};
var $author$project$Markdown$headingHtml = function (trimmed) {
	var level = $author$project$Markdown$headingLevel(trimmed);
	var kids = $author$project$Markdown$inline(
		$author$project$Markdown$headingText(trimmed));
	return (level === 1) ? A2($selm$html$Html$h1, _List_Nil, kids) : ((level === 2) ? A2($selm$html$Html$h2, _List_Nil, kids) : ((level === 3) ? A2($selm$html$Html$h3, _List_Nil, kids) : A2($selm$html$Html$h4, _List_Nil, kids)));
};
var $author$project$Markdown$isAtxHeading = function (trimmed) {
	return A2($selm$core$String$startsWith, '# ', trimmed) || (A2($selm$core$String$startsWith, '## ', trimmed) || (A2($selm$core$String$startsWith, '### ', trimmed) || A2($selm$core$String$startsWith, '#### ', trimmed)));
};
var $author$project$Markdown$takeParagraph = F2(
	function (lines, acc) {
		takeParagraph:
		while (true) {
			if (!lines.b) {
				return {
					rest: _List_Nil,
					text: A2(
						$selm$core$String$join,
						' ',
						$selm$core$List$reverse(acc))
				};
			} else {
				var line = lines.a;
				var rest = lines.b;
				var trimmed = $selm$core$String$trim(line);
				if ((trimmed === '') || (_Utils_eq(trimmed, $author$project$Markdown$fence) || (A2($selm$core$String$startsWith, $author$project$Markdown$fence, trimmed) || ($author$project$Markdown$isAtxHeading(trimmed) || ($author$project$Markdown$isQuote(trimmed) || ($author$project$Markdown$isUnorderedItem(trimmed) || $author$project$Markdown$isOrderedItem(trimmed))))))) {
					return {
						rest: lines,
						text: A2(
							$selm$core$String$join,
							' ',
							$selm$core$List$reverse(acc))
					};
				} else {
					var $temp$lines = rest,
						$temp$acc = A2($selm$core$List$cons, line, acc);
					lines = $temp$lines;
					acc = $temp$acc;
					continue takeParagraph;
				}
			}
		}
	});
var $author$project$Markdown$blocks = F2(
	function (lines, acc) {
		blocks:
		while (true) {
			if (!lines.b) {
				return acc;
			} else {
				var line = lines.a;
				var rest = lines.b;
				var trimmed = $selm$core$String$trim(line);
				if (_Utils_eq(trimmed, $author$project$Markdown$fence) || A2($selm$core$String$startsWith, $author$project$Markdown$fence, trimmed)) {
					var taken = A2($author$project$Markdown$takeFence, rest, _List_Nil);
					var $temp$lines = taken.rest,
						$temp$acc = A2(
						$selm$core$List$cons,
						A2(
							$author$project$Markdown$codeBlock,
							$author$project$Markdown$fenceLang(trimmed),
							taken.code),
						acc);
					lines = $temp$lines;
					acc = $temp$acc;
					continue blocks;
				} else {
					if ($author$project$Markdown$isAtxHeading(trimmed)) {
						var $temp$lines = rest,
							$temp$acc = A2(
							$selm$core$List$cons,
							$author$project$Markdown$headingHtml(trimmed),
							acc);
						lines = $temp$lines;
						acc = $temp$acc;
						continue blocks;
					} else {
						if ($author$project$Markdown$isQuote(trimmed)) {
							var taken = A2($author$project$Markdown$takeQuote, lines, _List_Nil);
							var $temp$lines = taken.rest,
								$temp$acc = A2(
								$selm$core$List$cons,
								$author$project$Markdown$quoteHtml(taken.lines),
								acc);
							lines = $temp$lines;
							acc = $temp$acc;
							continue blocks;
						} else {
							if ($author$project$Markdown$isUnorderedItem(trimmed)) {
								var taken = A3($author$project$Markdown$takeList, lines, false, _List_Nil);
								var $temp$lines = taken.rest,
									$temp$acc = A2(
									$selm$core$List$cons,
									A2(
										$selm$html$Html$ul,
										_List_Nil,
										$selm$core$List$reverse(taken.items)),
									acc);
								lines = $temp$lines;
								acc = $temp$acc;
								continue blocks;
							} else {
								if ($author$project$Markdown$isOrderedItem(trimmed)) {
									var taken = A3($author$project$Markdown$takeList, lines, true, _List_Nil);
									var $temp$lines = taken.rest,
										$temp$acc = A2(
										$selm$core$List$cons,
										A2(
											$selm$html$Html$ol,
											_List_Nil,
											$selm$core$List$reverse(taken.items)),
										acc);
									lines = $temp$lines;
									acc = $temp$acc;
									continue blocks;
								} else {
									if (trimmed === '') {
										var $temp$lines = rest,
											$temp$acc = acc;
										lines = $temp$lines;
										acc = $temp$acc;
										continue blocks;
									} else {
										var taken = A2($author$project$Markdown$takeParagraph, lines, _List_Nil);
										var $temp$lines = taken.rest,
											$temp$acc = A2(
											$selm$core$List$cons,
											A2(
												$selm$html$Html$p,
												_List_Nil,
												$author$project$Markdown$inline(taken.text)),
											acc);
										lines = $temp$lines;
										acc = $temp$acc;
										continue blocks;
									}
								}
							}
						}
					}
				}
			}
		}
	});
var $author$project$Markdown$quoteHtml = function (quoteLines) {
	return A2(
		$selm$html$Html$blockquote,
		_List_Nil,
		$selm$core$List$reverse(
			A2($author$project$Markdown$blocks, quoteLines, _List_Nil)));
};
var $author$project$Markdown$takeUntilClose = F2(
	function (lines, acc) {
		takeUntilClose:
		while (true) {
			if (!lines.b) {
				return $selm$core$Maybe$Nothing;
			} else {
				var line = lines.a;
				var rest = lines.b;
				if ($selm$core$String$trim(line) === '---') {
					return $selm$core$Maybe$Just(
						A2(
							$selm$core$String$join,
							'\u000A',
							$selm$core$List$reverse(acc)));
				} else {
					var $temp$lines = rest,
						$temp$acc = A2($selm$core$List$cons, line, acc);
					lines = $temp$lines;
					acc = $temp$acc;
					continue takeUntilClose;
				}
			}
		}
	});
var $author$project$Markdown$frontmatter = function (raw) {
	var lines = $selm$core$String$lines(raw);
	if (lines.b) {
		var first = lines.a;
		var rest = lines.b;
		return ($selm$core$String$trim(first) === '---') ? A2($author$project$Markdown$takeUntilClose, rest, _List_Nil) : $selm$core$Maybe$Nothing;
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $selm$core$String$trimLeft = _String_trimLeft;
var $author$project$Markdown$dropUntilClose = function (lines) {
	dropUntilClose:
	while (true) {
		if (!lines.b) {
			return _List_Nil;
		} else {
			var line = lines.a;
			var rest = lines.b;
			if ($selm$core$String$trim(line) === '---') {
				return rest;
			} else {
				var $temp$lines = rest;
				lines = $temp$lines;
				continue dropUntilClose;
			}
		}
	}
};
var $author$project$Markdown$dropFrontmatter = function (raw) {
	var lines = $selm$core$String$lines(raw);
	if (lines.b) {
		var first = lines.a;
		var rest = lines.b;
		return ($selm$core$String$trim(first) === '---') ? $selm$core$String$trimLeft(
			A2(
				$selm$core$String$join,
				'\u000A',
				$author$project$Markdown$dropUntilClose(rest))) : raw;
	} else {
		return raw;
	}
};
var $author$project$Markdown$stripFrontmatter = function (raw) {
	var _v0 = $author$project$Markdown$frontmatter(raw);
	if (_v0.$ === 'Just') {
		return $author$project$Markdown$dropFrontmatter(raw);
	} else {
		return raw;
	}
};
var $author$project$Markdown$toHtml = function (source) {
	return A2(
		$selm$html$Html$div,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('md')
			]),
		$selm$core$List$reverse(
			A2(
				$author$project$Markdown$blocks,
				$selm$core$String$lines(
					$author$project$Markdown$stripFrontmatter(source)),
				_List_Nil)));
};
var $author$project$OpenGraph$Article = {$: 'Article'};
var $selm$html$Html$article = _VirtualDom_node('article');
var $selm$core$String$toInt = _String_toInt;
var $author$project$ArticlesData$monthName = function (monthStr) {
	var _v0 = $selm$core$String$toInt(monthStr);
	_v0$12:
	while (true) {
		if (_v0.$ === 'Just') {
			switch (_v0.a) {
				case 1:
					return 'January';
				case 2:
					return 'February';
				case 3:
					return 'March';
				case 4:
					return 'April';
				case 5:
					return 'May';
				case 6:
					return 'June';
				case 7:
					return 'July';
				case 8:
					return 'August';
				case 9:
					return 'September';
				case 10:
					return 'October';
				case 11:
					return 'November';
				case 12:
					return 'December';
				default:
					break _v0$12;
			}
		} else {
			break _v0$12;
		}
	}
	return monthStr;
};
var $author$project$ArticlesData$formatDate = function (date) {
	var _v0 = A2($selm$core$String$split, '-', date);
	if (((_v0.b && _v0.b.b) && _v0.b.b.b) && (!_v0.b.b.b.b)) {
		var year = _v0.a;
		var _v1 = _v0.b;
		var month = _v1.a;
		var _v2 = _v1.b;
		var day = _v2.a;
		var _v3 = $selm$core$String$toInt(day);
		if (_v3.$ === 'Just') {
			var d = _v3.a;
			return $author$project$ArticlesData$monthName(month) + (' ' + ($selm$core$String$fromInt(d) + (', ' + year)));
		} else {
			return date;
		}
	} else {
		return date;
	}
};
var $selm$html$Html$Attributes$id = $selm$html$Html$Attributes$stringProperty('id');
var $selm$html$Html$Attributes$for = $selm$html$Html$Attributes$stringProperty('htmlFor');
var $selm$html$Html$form = _VirtualDom_node('form');
var $selm$html$Html$input = _VirtualDom_node('input');
var $selm$html$Html$label = _VirtualDom_node('label');
var $selm$html$Html$Attributes$type_ = $selm$html$Html$Attributes$stringProperty('type');
var $selm$html$Html$Attributes$action = function (uri) {
	return A2(
		$selm$html$Html$Attributes$stringProperty,
		'action',
		_VirtualDom_noJavaScriptUri(uri));
};
var $selm$html$Html$button = _VirtualDom_node('button');
var $selm$html$Html$Attributes$method = $selm$html$Html$Attributes$stringProperty('method');
var $selm$html$Html$section = _VirtualDom_node('section');
var $selm$html$Html$textarea = _VirtualDom_node('textarea');
var $author$project$Pages$Article$noticeView = function (notice) {
	switch (notice.$) {
		case 'NoNotice':
			return $selm$html$Html$text('');
		case 'Posted':
			return A2(
				$selm$html$Html$p,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('comments-status'),
						A2($selm$html$Html$Attributes$attribute, 'data-state', 'ok')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text('Thanks — your comment was posted.')
					]));
		case 'RateLimited':
			return A2(
				$selm$html$Html$p,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('comments-status'),
						A2($selm$html$Html$Attributes$attribute, 'data-state', 'error')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text('One comment per article per hour.')
					]));
		case 'BadRequest':
			var message = notice.a;
			return A2(
				$selm$html$Html$p,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('comments-status'),
						A2($selm$html$Html$Attributes$attribute, 'data-state', 'error')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(message)
					]));
		default:
			var message = notice.a;
			return A2(
				$selm$html$Html$p,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('comments-status'),
						A2($selm$html$Html$Attributes$attribute, 'data-state', 'error')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(message)
					]));
	}
};
var $selm$time$Time$Zone = F2(
	function (a, b) {
		return {$: 'Zone', a: a, b: b};
	});
var $selm$time$Time$utc = A2($selm$time$Time$Zone, 0, _List_Nil);
var $selm$parser$Parser$Advanced$bagToList = F2(
	function (bag, list) {
		bagToList:
		while (true) {
			switch (bag.$) {
				case 'Empty':
					return list;
				case 'AddRight':
					var bag1 = bag.a;
					var x = bag.b;
					var $temp$bag = bag1,
						$temp$list = A2($selm$core$List$cons, x, list);
					bag = $temp$bag;
					list = $temp$list;
					continue bagToList;
				default:
					var bag1 = bag.a;
					var bag2 = bag.b;
					var $temp$bag = bag1,
						$temp$list = A2($selm$parser$Parser$Advanced$bagToList, bag2, list);
					bag = $temp$bag;
					list = $temp$list;
					continue bagToList;
			}
		}
	});
var $selm$parser$Parser$Advanced$run = F2(
	function (_v0, src) {
		var parse = _v0.a;
		var _v1 = parse(
			{col: 1, row: 1, src: src, indent: 1, offset: 0, context: _List_Nil});
		if (_v1.$ === 'Good') {
			var value = _v1.b;
			return $selm$core$Result$Ok(value);
		} else {
			var bag = _v1.b;
			return $selm$core$Result$Err(
				A2($selm$parser$Parser$Advanced$bagToList, bag, _List_Nil));
		}
	});
var $selm$parser$Parser$DeadEnd = F3(
	function (row, col, problem) {
		return {col: col, row: row, problem: problem};
	});
var $selm$parser$Parser$problemToDeadEnd = function (p) {
	return A3($selm$parser$Parser$DeadEnd, p.row, p.col, p.problem);
};
var $selm$parser$Parser$run = F2(
	function (parser, source) {
		var _v0 = A2($selm$parser$Parser$Advanced$run, parser, source);
		if (_v0.$ === 'Ok') {
			var a = _v0.a;
			return $selm$core$Result$Ok(a);
		} else {
			var problems = _v0.a;
			return $selm$core$Result$Err(
				A2($selm$core$List$map, $selm$parser$Parser$problemToDeadEnd, problems));
		}
	});
var $selm$core$String$concat = function (strings) {
	return A2($selm$core$String$join, '', strings);
};
var $selm$core$Bitwise$and = _Bitwise_and;
var $selm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $selm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$selm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $selm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($selm$core$String$repeatHelp, n, chunk, '');
	});
var $selm$core$String$padLeft = F3(
	function (n, _char, string) {
		return _Utils_ap(
			A2(
				$selm$core$String$repeat,
				n - $selm$core$String$length(string),
				$selm$core$String$fromChar(_char)),
			string);
	});
var $selm$time$Time$pad2 = function (n) {
	return A3(
		$selm$core$String$padLeft,
		2,
		_Utils_chr('0'),
		$selm$core$String$fromInt(n));
};
var $selm$time$Time$pad3 = function (n) {
	return A3(
		$selm$core$String$padLeft,
		3,
		_Utils_chr('0'),
		$selm$core$String$fromInt(n));
};
var $selm$core$Basics$modBy = _Basics_modBy;
var $selm$core$Basics$ge = _Utils_ge;
var $selm$time$Time$flooredDiv = F2(
	function (numerator, denominator) {
		return $selm$core$Basics$floor(numerator / denominator);
	});
var $selm$time$Time$toCivil = function (minutes) {
	var rawDay = A2($selm$time$Time$flooredDiv, minutes, 60 * 24) + 719468;
	var era = (((rawDay >= 0) ? rawDay : (rawDay - 146096)) / 146097) | 0;
	var dayOfEra = rawDay - (era * 146097);
	var yearOfEra = ((((dayOfEra - ((dayOfEra / 1460) | 0)) + ((dayOfEra / 36524) | 0)) - ((dayOfEra / 146096) | 0)) / 365) | 0;
	var year = yearOfEra + (era * 400);
	var dayOfYear = dayOfEra - (((365 * yearOfEra) + ((yearOfEra / 4) | 0)) - ((yearOfEra / 100) | 0));
	var mp = (((5 * dayOfYear) + 2) / 153) | 0;
	var month = mp + ((mp < 10) ? 3 : (-9));
	return {
		day: (dayOfYear - ((((153 * mp) + 2) / 5) | 0)) + 1,
		year: year + ((month <= 2) ? 1 : 0),
		month: month
	};
};
var $selm$time$Time$posixToMillis = function (_v0) {
	var millis = _v0.a;
	return millis;
};
var $selm$time$Time$toAdjustedMinutesHelp = F3(
	function (defaultOffset, posixMinutes, eras) {
		toAdjustedMinutesHelp:
		while (true) {
			if (!eras.b) {
				return posixMinutes + defaultOffset;
			} else {
				var era = eras.a;
				var olderEras = eras.b;
				if (_Utils_cmp(era.start, posixMinutes) < 0) {
					return posixMinutes + era.offset;
				} else {
					var $temp$defaultOffset = defaultOffset,
						$temp$posixMinutes = posixMinutes,
						$temp$eras = olderEras;
					defaultOffset = $temp$defaultOffset;
					posixMinutes = $temp$posixMinutes;
					eras = $temp$eras;
					continue toAdjustedMinutesHelp;
				}
			}
		}
	});
var $selm$time$Time$toAdjustedMinutes = F2(
	function (_v0, time) {
		var defaultOffset = _v0.a;
		var eras = _v0.b;
		return A3(
			$selm$time$Time$toAdjustedMinutesHelp,
			defaultOffset,
			A2(
				$selm$time$Time$flooredDiv,
				$selm$time$Time$posixToMillis(time),
				60000),
			eras);
	});
var $selm$time$Time$toDay = F2(
	function (zone, time) {
		return $selm$time$Time$toCivil(
			A2($selm$time$Time$toAdjustedMinutes, zone, time)).day;
	});
var $selm$time$Time$toHour = F2(
	function (zone, time) {
		return A2(
			$selm$core$Basics$modBy,
			24,
			A2(
				$selm$time$Time$flooredDiv,
				A2($selm$time$Time$toAdjustedMinutes, zone, time),
				60));
	});
var $selm$time$Time$toYear = F2(
	function (zone, time) {
		return $selm$time$Time$toCivil(
			A2($selm$time$Time$toAdjustedMinutes, zone, time)).year;
	});
var $selm$time$Time$Apr = {$: 'Apr'};
var $selm$time$Time$Aug = {$: 'Aug'};
var $selm$time$Time$Dec = {$: 'Dec'};
var $selm$time$Time$Feb = {$: 'Feb'};
var $selm$time$Time$Jan = {$: 'Jan'};
var $selm$time$Time$Jul = {$: 'Jul'};
var $selm$time$Time$Jun = {$: 'Jun'};
var $selm$time$Time$Mar = {$: 'Mar'};
var $selm$time$Time$May = {$: 'May'};
var $selm$time$Time$Nov = {$: 'Nov'};
var $selm$time$Time$Oct = {$: 'Oct'};
var $selm$time$Time$Sep = {$: 'Sep'};
var $selm$time$Time$toMonth = F2(
	function (zone, time) {
		var _v0 = $selm$time$Time$toCivil(
			A2($selm$time$Time$toAdjustedMinutes, zone, time)).month;
		switch (_v0) {
			case 1:
				return $selm$time$Time$Jan;
			case 2:
				return $selm$time$Time$Feb;
			case 3:
				return $selm$time$Time$Mar;
			case 4:
				return $selm$time$Time$Apr;
			case 5:
				return $selm$time$Time$May;
			case 6:
				return $selm$time$Time$Jun;
			case 7:
				return $selm$time$Time$Jul;
			case 8:
				return $selm$time$Time$Aug;
			case 9:
				return $selm$time$Time$Sep;
			case 10:
				return $selm$time$Time$Oct;
			case 11:
				return $selm$time$Time$Nov;
			default:
				return $selm$time$Time$Dec;
		}
	});
var $selm$time$Time$toMillis = F2(
	function (_v0, time) {
		return A2(
			$selm$core$Basics$modBy,
			1000,
			$selm$time$Time$posixToMillis(time));
	});
var $selm$time$Time$toMinute = F2(
	function (zone, time) {
		return A2(
			$selm$core$Basics$modBy,
			60,
			A2($selm$time$Time$toAdjustedMinutes, zone, time));
	});
var $selm$time$Time$toOffset = F2(
	function (zone, time) {
		return A2($selm$time$Time$toAdjustedMinutes, zone, time) - A2(
			$selm$time$Time$flooredDiv,
			$selm$time$Time$posixToMillis(time),
			60000);
	});
var $selm$time$Time$toSecond = F2(
	function (_v0, time) {
		return A2(
			$selm$core$Basics$modBy,
			60,
			A2(
				$selm$time$Time$flooredDiv,
				$selm$time$Time$posixToMillis(time),
				1000));
	});
var $selm$time$Time$monthAbbr = function (month) {
	switch (month.$) {
		case 'Jan':
			return 'Jan';
		case 'Feb':
			return 'Feb';
		case 'Mar':
			return 'Mar';
		case 'Apr':
			return 'Apr';
		case 'May':
			return 'May';
		case 'Jun':
			return 'Jun';
		case 'Jul':
			return 'Jul';
		case 'Aug':
			return 'Aug';
		case 'Sep':
			return 'Sep';
		case 'Oct':
			return 'Oct';
		case 'Nov':
			return 'Nov';
		default:
			return 'Dec';
	}
};
var $selm$time$Time$monthFull = function (month) {
	switch (month.$) {
		case 'Jan':
			return 'January';
		case 'Feb':
			return 'February';
		case 'Mar':
			return 'March';
		case 'Apr':
			return 'April';
		case 'May':
			return 'May';
		case 'Jun':
			return 'June';
		case 'Jul':
			return 'July';
		case 'Aug':
			return 'August';
		case 'Sep':
			return 'September';
		case 'Oct':
			return 'October';
		case 'Nov':
			return 'November';
		default:
			return 'December';
	}
};
var $selm$time$Time$Fri = {$: 'Fri'};
var $selm$time$Time$Mon = {$: 'Mon'};
var $selm$time$Time$Sat = {$: 'Sat'};
var $selm$time$Time$Sun = {$: 'Sun'};
var $selm$time$Time$Thu = {$: 'Thu'};
var $selm$time$Time$Tue = {$: 'Tue'};
var $selm$time$Time$Wed = {$: 'Wed'};
var $selm$time$Time$toWeekday = F2(
	function (zone, time) {
		var _v0 = A2(
			$selm$core$Basics$modBy,
			7,
			A2(
				$selm$time$Time$flooredDiv,
				A2($selm$time$Time$toAdjustedMinutes, zone, time),
				60 * 24));
		switch (_v0) {
			case 0:
				return $selm$time$Time$Thu;
			case 1:
				return $selm$time$Time$Fri;
			case 2:
				return $selm$time$Time$Sat;
			case 3:
				return $selm$time$Time$Sun;
			case 4:
				return $selm$time$Time$Mon;
			case 5:
				return $selm$time$Time$Tue;
			default:
				return $selm$time$Time$Wed;
		}
	});
var $selm$time$Time$monthNumber = function (month) {
	switch (month.$) {
		case 'Jan':
			return 1;
		case 'Feb':
			return 2;
		case 'Mar':
			return 3;
		case 'Apr':
			return 4;
		case 'May':
			return 5;
		case 'Jun':
			return 6;
		case 'Jul':
			return 7;
		case 'Aug':
			return 8;
		case 'Sep':
			return 9;
		case 'Oct':
			return 10;
		case 'Nov':
			return 11;
		default:
			return 12;
	}
};
var $selm$time$Time$weekdayAbbr = function (weekday) {
	switch (weekday.$) {
		case 'Mon':
			return 'Mon';
		case 'Tue':
			return 'Tue';
		case 'Wed':
			return 'Wed';
		case 'Thu':
			return 'Thu';
		case 'Fri':
			return 'Fri';
		case 'Sat':
			return 'Sat';
		default:
			return 'Sun';
	}
};
var $selm$time$Time$weekdayFull = function (weekday) {
	switch (weekday.$) {
		case 'Mon':
			return 'Monday';
		case 'Tue':
			return 'Tuesday';
		case 'Wed':
			return 'Wednesday';
		case 'Thu':
			return 'Thursday';
		case 'Fri':
			return 'Friday';
		case 'Sat':
			return 'Saturday';
		default:
			return 'Sunday';
	}
};
var $selm$time$Time$formatOffset = function (minutes) {
	var absMin = (minutes < 0) ? (0 - minutes) : minutes;
	var sign = (minutes < 0) ? '-' : '+';
	return _Utils_ap(
		sign,
		_Utils_ap(
			$selm$time$Time$pad2((absMin / 60) | 0),
			$selm$time$Time$pad2(
				A2($selm$core$Basics$modBy, 60, absMin))));
};
var $selm$time$Time$weekdayNumber = function (weekday) {
	switch (weekday.$) {
		case 'Sun':
			return 0;
		case 'Mon':
			return 1;
		case 'Tue':
			return 2;
		case 'Wed':
			return 3;
		case 'Thu':
			return 4;
		case 'Fri':
			return 5;
		default:
			return 6;
	}
};
var $selm$time$Time$renderFormatChunk = F3(
	function (zone, posix, chunk) {
		switch (chunk.$) {
			case 'FormatLiteral':
				var s = chunk.a;
				return s;
			case 'FormatYear':
				return $selm$core$String$fromInt(
					A2($selm$time$Time$toYear, zone, posix));
			case 'FormatYear2':
				return $selm$time$Time$pad2(
					A2(
						$selm$core$Basics$modBy,
						100,
						A2($selm$time$Time$toYear, zone, posix)));
			case 'FormatMonthPad':
				return $selm$time$Time$pad2(
					$selm$time$Time$monthNumber(
						A2($selm$time$Time$toMonth, zone, posix)));
			case 'FormatDayPad':
				return $selm$time$Time$pad2(
					A2($selm$time$Time$toDay, zone, posix));
			case 'FormatHour24':
				return $selm$time$Time$pad2(
					A2($selm$time$Time$toHour, zone, posix));
			case 'FormatMinutePad':
				return $selm$time$Time$pad2(
					A2($selm$time$Time$toMinute, zone, posix));
			case 'FormatSecondPad':
				return $selm$time$Time$pad2(
					A2($selm$time$Time$toSecond, zone, posix));
			case 'FormatHour12':
				var h = A2($selm$time$Time$toHour, zone, posix);
				var h12 = A2($selm$core$Basics$modBy, 12, h);
				return $selm$time$Time$pad2(
					(!h12) ? 12 : h12);
			case 'FormatAmPm':
				return (A2($selm$time$Time$toHour, zone, posix) < 12) ? 'AM' : 'PM';
			case 'FormatWeekdayAbbr':
				return $selm$time$Time$weekdayAbbr(
					A2($selm$time$Time$toWeekday, zone, posix));
			case 'FormatWeekdayFull':
				return $selm$time$Time$weekdayFull(
					A2($selm$time$Time$toWeekday, zone, posix));
			case 'FormatMonthAbbr':
				return $selm$time$Time$monthAbbr(
					A2($selm$time$Time$toMonth, zone, posix));
			case 'FormatMonthFull':
				return $selm$time$Time$monthFull(
					A2($selm$time$Time$toMonth, zone, posix));
			case 'FormatWeekdayNum':
				return $selm$core$String$fromInt(
					$selm$time$Time$weekdayNumber(
						A2($selm$time$Time$toWeekday, zone, posix)));
			case 'FormatMillis':
				return $selm$time$Time$pad3(
					A2($selm$time$Time$toMillis, zone, posix));
			default:
				return $selm$time$Time$formatOffset(
					A2($selm$time$Time$toOffset, zone, posix));
		}
	});
var $selm$parser$Parser$Advanced$Bad = F2(
	function (a, b) {
		return {$: 'Bad', a: a, b: b};
	});
var $selm$parser$Parser$Advanced$Good = F3(
	function (a, b, c) {
		return {$: 'Good', a: a, b: b, c: c};
	});
var $selm$core$Basics$identity = function (x) {
	return x;
};
var $selm$parser$Parser$Advanced$Parser = function (a) {
	return {$: 'Parser', a: a};
};
var $selm$parser$Parser$Advanced$map = F2(
	function (func, _v0) {
		var parse = _v0.a;
		return $selm$parser$Parser$Advanced$Parser(
			function (s0) {
				var _v1 = parse(s0);
				if (_v1.$ === 'Good') {
					var p = _v1.a;
					var a = _v1.b;
					var s1 = _v1.c;
					return A3(
						$selm$parser$Parser$Advanced$Good,
						p,
						func(a),
						s1);
				} else {
					var p = _v1.a;
					var x = _v1.b;
					return A2($selm$parser$Parser$Advanced$Bad, p, x);
				}
			});
	});
var $selm$parser$Parser$map = $selm$parser$Parser$Advanced$map;
var $selm$parser$Parser$Advanced$loopHelp = F4(
	function (p, state, callback, s0) {
		loopHelp:
		while (true) {
			var _v0 = callback(state);
			var parse = _v0.a;
			var _v1 = parse(s0);
			if (_v1.$ === 'Good') {
				var p1 = _v1.a;
				var step = _v1.b;
				var s1 = _v1.c;
				if (step.$ === 'Loop') {
					var newState = step.a;
					var $temp$p = p || p1,
						$temp$state = newState,
						$temp$callback = callback,
						$temp$s0 = s1;
					p = $temp$p;
					state = $temp$state;
					callback = $temp$callback;
					s0 = $temp$s0;
					continue loopHelp;
				} else {
					var result = step.a;
					return A3($selm$parser$Parser$Advanced$Good, p || p1, result, s1);
				}
			} else {
				var p1 = _v1.a;
				var x = _v1.b;
				return A2($selm$parser$Parser$Advanced$Bad, p || p1, x);
			}
		}
	});
var $selm$parser$Parser$Advanced$loop = F2(
	function (state, callback) {
		return $selm$parser$Parser$Advanced$Parser(
			function (s) {
				return A4($selm$parser$Parser$Advanced$loopHelp, false, state, callback, s);
			});
	});
var $selm$parser$Parser$Advanced$Done = function (a) {
	return {$: 'Done', a: a};
};
var $selm$parser$Parser$Advanced$Loop = function (a) {
	return {$: 'Loop', a: a};
};
var $selm$parser$Parser$toAdvancedStep = function (step) {
	if (step.$ === 'Loop') {
		var s = step.a;
		return $selm$parser$Parser$Advanced$Loop(s);
	} else {
		var a = step.a;
		return $selm$parser$Parser$Advanced$Done(a);
	}
};
var $selm$parser$Parser$loop = F2(
	function (state, callback) {
		return A2(
			$selm$parser$Parser$Advanced$loop,
			state,
			function (s) {
				return A2(
					$selm$parser$Parser$map,
					$selm$parser$Parser$toAdvancedStep,
					callback(s));
			});
	});
var $selm$parser$Parser$Advanced$Empty = {$: 'Empty'};
var $selm$parser$Parser$Advanced$DeadEnd = F4(
	function (row, col, problem, contextStack) {
		return {col: col, row: row, problem: problem, contextStack: contextStack};
	});
var $selm$parser$Parser$Advanced$AddRight = F2(
	function (a, b) {
		return {$: 'AddRight', a: a, b: b};
	});
var $selm$parser$Parser$Advanced$fromState = F2(
	function (s, x) {
		return A2(
			$selm$parser$Parser$Advanced$AddRight,
			$selm$parser$Parser$Advanced$Empty,
			A4($selm$parser$Parser$Advanced$DeadEnd, s.row, s.col, x, s.context));
	});
var $selm$parser$Parser$Advanced$end = function (x) {
	return $selm$parser$Parser$Advanced$Parser(
		function (s) {
			return _Utils_eq(
				$selm$core$String$length(s.src),
				s.offset) ? A3($selm$parser$Parser$Advanced$Good, false, _Utils_Tuple0, s) : A2(
				$selm$parser$Parser$Advanced$Bad,
				false,
				A2($selm$parser$Parser$Advanced$fromState, s, x));
		});
};
var $selm$parser$Parser$ExpectingEnd = {$: 'ExpectingEnd'};
var $selm$parser$Parser$end = $selm$parser$Parser$Advanced$end($selm$parser$Parser$ExpectingEnd);
var $selm$parser$Parser$Done = function (a) {
	return {$: 'Done', a: a};
};
var $selm$parser$Parser$Loop = function (a) {
	return {$: 'Loop', a: a};
};
var $selm$parser$Parser$Advanced$Append = F2(
	function (a, b) {
		return {$: 'Append', a: a, b: b};
	});
var $selm$parser$Parser$Advanced$oneOfHelp = F3(
	function (s0, bag, parsers) {
		oneOfHelp:
		while (true) {
			if (!parsers.b) {
				return A2($selm$parser$Parser$Advanced$Bad, false, bag);
			} else {
				var parse = parsers.a.a;
				var remainingParsers = parsers.b;
				var _v1 = parse(s0);
				if (_v1.$ === 'Good') {
					var step = _v1;
					return step;
				} else {
					var step = _v1;
					var p = step.a;
					var x = step.b;
					if (p) {
						return step;
					} else {
						var $temp$s0 = s0,
							$temp$bag = A2($selm$parser$Parser$Advanced$Append, bag, x),
							$temp$parsers = remainingParsers;
						s0 = $temp$s0;
						bag = $temp$bag;
						parsers = $temp$parsers;
						continue oneOfHelp;
					}
				}
			}
		}
	});
var $selm$parser$Parser$Advanced$oneOf = function (parsers) {
	return $selm$parser$Parser$Advanced$Parser(
		function (s) {
			return A3($selm$parser$Parser$Advanced$oneOfHelp, s, $selm$parser$Parser$Advanced$Empty, parsers);
		});
};
var $selm$parser$Parser$oneOf = $selm$parser$Parser$Advanced$oneOf;
var $selm$parser$Parser$Advanced$andThen = F2(
	function (callback, _v0) {
		var parseA = _v0.a;
		return $selm$parser$Parser$Advanced$Parser(
			function (s0) {
				var _v1 = parseA(s0);
				if (_v1.$ === 'Bad') {
					var p = _v1.a;
					var x = _v1.b;
					return A2($selm$parser$Parser$Advanced$Bad, p, x);
				} else {
					var p1 = _v1.a;
					var a = _v1.b;
					var s1 = _v1.c;
					var _v2 = callback(a);
					var parseB = _v2.a;
					var _v3 = parseB(s1);
					if (_v3.$ === 'Bad') {
						var p2 = _v3.a;
						var x = _v3.b;
						return A2($selm$parser$Parser$Advanced$Bad, p1 || p2, x);
					} else {
						var p2 = _v3.a;
						var b = _v3.b;
						var s2 = _v3.c;
						return A3($selm$parser$Parser$Advanced$Good, p1 || p2, b, s2);
					}
				}
			});
	});
var $selm$parser$Parser$andThen = $selm$parser$Parser$Advanced$andThen;
var $selm$parser$Parser$Problem = function (a) {
	return {$: 'Problem', a: a};
};
var $selm$parser$Parser$Advanced$problem = function (x) {
	return $selm$parser$Parser$Advanced$Parser(
		function (s) {
			return A2(
				$selm$parser$Parser$Advanced$Bad,
				false,
				A2($selm$parser$Parser$Advanced$fromState, s, x));
		});
};
var $selm$parser$Parser$problem = function (msg) {
	return $selm$parser$Parser$Advanced$problem(
		$selm$parser$Parser$Problem(msg));
};
var $selm$parser$Parser$Advanced$succeed = function (a) {
	return $selm$parser$Parser$Advanced$Parser(
		function (s) {
			return A3($selm$parser$Parser$Advanced$Good, false, a, s);
		});
};
var $selm$parser$Parser$succeed = $selm$parser$Parser$Advanced$succeed;
var $selm$parser$Parser$Advanced$isSubChar = _Parser_isSubChar;
var $selm$parser$Parser$Advanced$chompWhileHelp = F5(
	function (isGood, offset, row, col, s0) {
		chompWhileHelp:
		while (true) {
			var newOffset = A3($selm$parser$Parser$Advanced$isSubChar, isGood, offset, s0.src);
			if (_Utils_eq(newOffset, -1)) {
				return A3(
					$selm$parser$Parser$Advanced$Good,
					_Utils_cmp(s0.offset, offset) < 0,
					_Utils_Tuple0,
					{col: col, row: row, src: s0.src, indent: s0.indent, offset: offset, context: s0.context});
			} else {
				if (_Utils_eq(newOffset, -2)) {
					var $temp$isGood = isGood,
						$temp$offset = offset + 1,
						$temp$row = row + 1,
						$temp$col = 1,
						$temp$s0 = s0;
					isGood = $temp$isGood;
					offset = $temp$offset;
					row = $temp$row;
					col = $temp$col;
					s0 = $temp$s0;
					continue chompWhileHelp;
				} else {
					var $temp$isGood = isGood,
						$temp$offset = newOffset,
						$temp$row = row,
						$temp$col = col + 1,
						$temp$s0 = s0;
					isGood = $temp$isGood;
					offset = $temp$offset;
					row = $temp$row;
					col = $temp$col;
					s0 = $temp$s0;
					continue chompWhileHelp;
				}
			}
		}
	});
var $selm$parser$Parser$Advanced$chompWhile = function (isGood) {
	return $selm$parser$Parser$Advanced$Parser(
		function (s) {
			return A5($selm$parser$Parser$Advanced$chompWhileHelp, isGood, s.offset, s.row, s.col, s);
		});
};
var $selm$parser$Parser$chompWhile = $selm$parser$Parser$Advanced$chompWhile;
var $selm$time$Time$FormatLiteral = function (a) {
	return {$: 'FormatLiteral', a: a};
};
var $selm$core$Basics$always = F2(
	function (a, _v0) {
		return a;
	});
var $selm$parser$Parser$Advanced$mapChompedString = F2(
	function (func, _v0) {
		var parse = _v0.a;
		return $selm$parser$Parser$Advanced$Parser(
			function (s0) {
				var _v1 = parse(s0);
				if (_v1.$ === 'Bad') {
					var p = _v1.a;
					var x = _v1.b;
					return A2($selm$parser$Parser$Advanced$Bad, p, x);
				} else {
					var p = _v1.a;
					var a = _v1.b;
					var s1 = _v1.c;
					return A3(
						$selm$parser$Parser$Advanced$Good,
						p,
						A2(
							func,
							A3($selm$core$String$slice, s0.offset, s1.offset, s0.src),
							a),
						s1);
				}
			});
	});
var $selm$parser$Parser$Advanced$getChompedString = function (parser) {
	return A2($selm$parser$Parser$Advanced$mapChompedString, $selm$core$Basics$always, parser);
};
var $selm$parser$Parser$getChompedString = $selm$parser$Parser$Advanced$getChompedString;
var $selm$time$Time$formatLiteralChunk = A2(
	$selm$parser$Parser$andThen,
	function (s) {
		return $selm$core$String$isEmpty(s) ? $selm$parser$Parser$problem('expected literal') : $selm$parser$Parser$succeed(
			$selm$time$Time$FormatLiteral(s));
	},
	$selm$parser$Parser$getChompedString(
		$selm$parser$Parser$chompWhile(
			function (c) {
				return !_Utils_eq(
					c,
					_Utils_chr('%'));
			})));
var $selm$parser$Parser$Advanced$map2 = F3(
	function (func, _v0, _v1) {
		var parseA = _v0.a;
		var parseB = _v1.a;
		return $selm$parser$Parser$Advanced$Parser(
			function (s0) {
				var _v2 = parseA(s0);
				if (_v2.$ === 'Bad') {
					var p = _v2.a;
					var x = _v2.b;
					return A2($selm$parser$Parser$Advanced$Bad, p, x);
				} else {
					var p1 = _v2.a;
					var a = _v2.b;
					var s1 = _v2.c;
					var _v3 = parseB(s1);
					if (_v3.$ === 'Bad') {
						var p2 = _v3.a;
						var x = _v3.b;
						return A2($selm$parser$Parser$Advanced$Bad, p1 || p2, x);
					} else {
						var p2 = _v3.a;
						var b = _v3.b;
						var s2 = _v3.c;
						return A3(
							$selm$parser$Parser$Advanced$Good,
							p1 || p2,
							A2(func, a, b),
							s2);
					}
				}
			});
	});
var $selm$parser$Parser$Advanced$keeper = F2(
	function (parseFunc, parseArg) {
		return A3($selm$parser$Parser$Advanced$map2, $selm$core$Basics$apL, parseFunc, parseArg);
	});
var $selm$parser$Parser$keeper = $selm$parser$Parser$Advanced$keeper;
var $selm$parser$Parser$Advanced$Token = F2(
	function (a, b) {
		return {$: 'Token', a: a, b: b};
	});
var $selm$parser$Parser$Advanced$isSubString = _Parser_isSubString;
var $selm$parser$Parser$Advanced$token = function (_v0) {
	var str = _v0.a;
	var expecting = _v0.b;
	var progress = !$selm$core$String$isEmpty(str);
	return $selm$parser$Parser$Advanced$Parser(
		function (s) {
			var _v1 = A5($selm$parser$Parser$Advanced$isSubString, str, s.offset, s.row, s.col, s.src);
			var newOffset = _v1.a;
			var newRow = _v1.b;
			var newCol = _v1.c;
			return _Utils_eq(newOffset, -1) ? A2(
				$selm$parser$Parser$Advanced$Bad,
				false,
				A2($selm$parser$Parser$Advanced$fromState, s, expecting)) : A3(
				$selm$parser$Parser$Advanced$Good,
				progress,
				_Utils_Tuple0,
				{col: newCol, row: newRow, src: s.src, indent: s.indent, offset: newOffset, context: s.context});
		});
};
var $selm$parser$Parser$Advanced$symbol = $selm$parser$Parser$Advanced$token;
var $selm$parser$Parser$ExpectingSymbol = function (a) {
	return {$: 'ExpectingSymbol', a: a};
};
var $selm$parser$Parser$symbol = function (str) {
	return $selm$parser$Parser$Advanced$symbol(
		A2(
			$selm$parser$Parser$Advanced$Token,
			str,
			$selm$parser$Parser$ExpectingSymbol(str)));
};
var $selm$parser$Parser$Advanced$chompIf = F2(
	function (isGood, expecting) {
		return $selm$parser$Parser$Advanced$Parser(
			function (s) {
				var newOffset = A3($selm$parser$Parser$Advanced$isSubChar, isGood, s.offset, s.src);
				return _Utils_eq(newOffset, -1) ? A2(
					$selm$parser$Parser$Advanced$Bad,
					false,
					A2($selm$parser$Parser$Advanced$fromState, s, expecting)) : (_Utils_eq(newOffset, -2) ? A3(
					$selm$parser$Parser$Advanced$Good,
					true,
					_Utils_Tuple0,
					{col: 1, row: s.row + 1, src: s.src, indent: s.indent, offset: s.offset + 1, context: s.context}) : A3(
					$selm$parser$Parser$Advanced$Good,
					true,
					_Utils_Tuple0,
					{col: s.col + 1, row: s.row, src: s.src, indent: s.indent, offset: newOffset, context: s.context}));
			});
	});
var $selm$parser$Parser$UnexpectedChar = {$: 'UnexpectedChar'};
var $selm$parser$Parser$chompIf = function (isGood) {
	return A2($selm$parser$Parser$Advanced$chompIf, isGood, $selm$parser$Parser$UnexpectedChar);
};
var $selm$parser$Parser$Advanced$ignorer = F2(
	function (keepParser, ignoreParser) {
		return A3($selm$parser$Parser$Advanced$map2, $selm$core$Basics$always, keepParser, ignoreParser);
	});
var $selm$parser$Parser$ignorer = $selm$parser$Parser$Advanced$ignorer;
var $selm$time$Time$FormatAmPm = {$: 'FormatAmPm'};
var $selm$time$Time$FormatYear = {$: 'FormatYear'};
var $selm$time$Time$FormatYear2 = {$: 'FormatYear2'};
var $selm$time$Time$FormatDayPad = {$: 'FormatDayPad'};
var $selm$time$Time$FormatHour12 = {$: 'FormatHour12'};
var $selm$time$Time$FormatHour24 = {$: 'FormatHour24'};
var $selm$time$Time$FormatMillis = {$: 'FormatMillis'};
var $selm$time$Time$FormatOffset = {$: 'FormatOffset'};
var $selm$time$Time$FormatMonthPad = {$: 'FormatMonthPad'};
var $selm$time$Time$FormatMinutePad = {$: 'FormatMinutePad'};
var $selm$time$Time$FormatMonthAbbr = {$: 'FormatMonthAbbr'};
var $selm$time$Time$FormatMonthFull = {$: 'FormatMonthFull'};
var $selm$time$Time$FormatSecondPad = {$: 'FormatSecondPad'};
var $selm$time$Time$FormatWeekdayNum = {$: 'FormatWeekdayNum'};
var $selm$time$Time$FormatWeekdayAbbr = {$: 'FormatWeekdayAbbr'};
var $selm$time$Time$FormatWeekdayFull = {$: 'FormatWeekdayFull'};
var $selm$time$Time$formatPercentChunk = A2(
	$selm$parser$Parser$keeper,
	A2(
		$selm$parser$Parser$ignorer,
		$selm$parser$Parser$succeed($selm$core$Basics$identity),
		$selm$parser$Parser$symbol('%')),
	$selm$parser$Parser$oneOf(
		_List_fromArray(
			[
				A2(
				$selm$parser$Parser$map,
				function (_v0) {
					return $selm$time$Time$FormatLiteral('%');
				},
				$selm$parser$Parser$symbol('%')),
				A2(
				$selm$parser$Parser$map,
				function (_v1) {
					return $selm$time$Time$FormatYear;
				},
				$selm$parser$Parser$symbol('Y')),
				A2(
				$selm$parser$Parser$map,
				function (_v2) {
					return $selm$time$Time$FormatYear2;
				},
				$selm$parser$Parser$symbol('y')),
				A2(
				$selm$parser$Parser$map,
				function (_v3) {
					return $selm$time$Time$FormatMonthPad;
				},
				$selm$parser$Parser$symbol('m')),
				A2(
				$selm$parser$Parser$map,
				function (_v4) {
					return $selm$time$Time$FormatDayPad;
				},
				$selm$parser$Parser$symbol('d')),
				A2(
				$selm$parser$Parser$map,
				function (_v5) {
					return $selm$time$Time$FormatHour24;
				},
				$selm$parser$Parser$symbol('H')),
				A2(
				$selm$parser$Parser$map,
				function (_v6) {
					return $selm$time$Time$FormatMinutePad;
				},
				$selm$parser$Parser$symbol('M')),
				A2(
				$selm$parser$Parser$map,
				function (_v7) {
					return $selm$time$Time$FormatSecondPad;
				},
				$selm$parser$Parser$symbol('S')),
				A2(
				$selm$parser$Parser$map,
				function (_v8) {
					return $selm$time$Time$FormatHour12;
				},
				$selm$parser$Parser$symbol('I')),
				A2(
				$selm$parser$Parser$map,
				function (_v9) {
					return $selm$time$Time$FormatAmPm;
				},
				$selm$parser$Parser$symbol('p')),
				A2(
				$selm$parser$Parser$map,
				function (_v10) {
					return $selm$time$Time$FormatWeekdayAbbr;
				},
				$selm$parser$Parser$symbol('a')),
				A2(
				$selm$parser$Parser$map,
				function (_v11) {
					return $selm$time$Time$FormatWeekdayFull;
				},
				$selm$parser$Parser$symbol('A')),
				A2(
				$selm$parser$Parser$map,
				function (_v12) {
					return $selm$time$Time$FormatMonthAbbr;
				},
				$selm$parser$Parser$symbol('b')),
				A2(
				$selm$parser$Parser$map,
				function (_v13) {
					return $selm$time$Time$FormatMonthFull;
				},
				$selm$parser$Parser$symbol('B')),
				A2(
				$selm$parser$Parser$map,
				function (_v14) {
					return $selm$time$Time$FormatWeekdayNum;
				},
				$selm$parser$Parser$symbol('w')),
				A2(
				$selm$parser$Parser$map,
				function (_v15) {
					return $selm$time$Time$FormatMillis;
				},
				$selm$parser$Parser$symbol('f')),
				A2(
				$selm$parser$Parser$map,
				function (_v16) {
					return $selm$time$Time$FormatOffset;
				},
				$selm$parser$Parser$symbol('z')),
				A2(
				$selm$parser$Parser$map,
				function (_v17) {
					return $selm$time$Time$FormatLiteral('%');
				},
				$selm$parser$Parser$end),
				A2(
				$selm$parser$Parser$map,
				function (s) {
					return $selm$time$Time$FormatLiteral('%' + s);
				},
				$selm$parser$Parser$getChompedString(
					$selm$parser$Parser$chompIf(
						function (_v18) {
							return true;
						})))
			])));
var $selm$time$Time$formatChunksHelp = function (rev) {
	return $selm$parser$Parser$oneOf(
		_List_fromArray(
			[
				A2(
				$selm$parser$Parser$map,
				function (_v0) {
					return $selm$parser$Parser$Done(
						$selm$core$List$reverse(rev));
				},
				$selm$parser$Parser$end),
				A2(
				$selm$parser$Parser$map,
				function (chunk) {
					return $selm$parser$Parser$Loop(
						A2($selm$core$List$cons, chunk, rev));
				},
				$selm$time$Time$formatPercentChunk),
				A2(
				$selm$parser$Parser$map,
				function (chunk) {
					return $selm$parser$Parser$Loop(
						A2($selm$core$List$cons, chunk, rev));
				},
				$selm$time$Time$formatLiteralChunk)
			]));
};
var $selm$time$Time$formatTemplateParser = A2($selm$parser$Parser$loop, _List_Nil, $selm$time$Time$formatChunksHelp);
var $selm$time$Time$format = F3(
	function (template, zone, posix) {
		var _v0 = A2($selm$parser$Parser$run, $selm$time$Time$formatTemplateParser, template);
		if (_v0.$ === 'Ok') {
			var chunks = _v0.a;
			return $selm$core$String$concat(
				A2(
					$selm$core$List$map,
					A2($selm$time$Time$renderFormatChunk, zone, posix),
					chunks));
		} else {
			return template;
		}
	});
var $selm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (maybeValue.$ === 'Just') {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $selm$core$Maybe$Nothing;
		}
	});
var $selm$core$Result$toMaybe = function (result) {
	if (result.$ === 'Ok') {
		var v = result.a;
		return $selm$core$Maybe$Just(v);
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $selm$time$Date$civilFromDays = function (days) {
	var rawDay = days + 719468;
	var era = (rawDay >= 0) ? ((rawDay / 146097) | 0) : (((rawDay - 146096) / 146097) | 0);
	var dayOfEra = rawDay - (era * 146097);
	var yearOfEra = ((((dayOfEra - ((dayOfEra / 1460) | 0)) + ((dayOfEra / 36524) | 0)) - ((dayOfEra / 146096) | 0)) / 365) | 0;
	var dayOfYear = dayOfEra - (((365 * yearOfEra) + ((yearOfEra / 4) | 0)) - ((yearOfEra / 100) | 0));
	var mp = (((5 * dayOfYear) + 2) / 153) | 0;
	var monthNum = mp + ((mp < 10) ? 3 : (-9));
	var y = yearOfEra + (era * 400);
	var yearNum = y + ((monthNum <= 2) ? 1 : 0);
	return {day: (dayOfYear - ((((153 * mp) + 2) / 5) | 0)) + 1, year: yearNum, month: monthNum};
};
var $selm$time$Date$day = function (_v0) {
	var days = _v0.a;
	return $selm$time$Date$civilFromDays(days).day;
};
var $selm$time$Date$year = function (_v0) {
	var days = _v0.a;
	return $selm$time$Date$civilFromDays(days).year;
};
var $selm$time$Date$intToMonth = function (n) {
	switch (n) {
		case 1:
			return $selm$time$Time$Jan;
		case 2:
			return $selm$time$Time$Feb;
		case 3:
			return $selm$time$Time$Mar;
		case 4:
			return $selm$time$Time$Apr;
		case 5:
			return $selm$time$Time$May;
		case 6:
			return $selm$time$Time$Jun;
		case 7:
			return $selm$time$Time$Jul;
		case 8:
			return $selm$time$Time$Aug;
		case 9:
			return $selm$time$Time$Sep;
		case 10:
			return $selm$time$Time$Oct;
		case 11:
			return $selm$time$Time$Nov;
		default:
			return $selm$time$Time$Dec;
	}
};
var $selm$time$Date$month = function (_v0) {
	var days = _v0.a;
	return $selm$time$Date$intToMonth(
		$selm$time$Date$civilFromDays(days).month);
};
var $selm$time$Date$Date = function (a) {
	return {$: 'Date', a: a};
};
var $selm$time$Date$addDays = F2(
	function (n, _v0) {
		var days = _v0.a;
		return $selm$time$Date$Date(days + n);
	});
var $selm$time$Date$monthToInt = function (m) {
	switch (m.$) {
		case 'Jan':
			return 1;
		case 'Feb':
			return 2;
		case 'Mar':
			return 3;
		case 'Apr':
			return 4;
		case 'May':
			return 5;
		case 'Jun':
			return 6;
		case 'Jul':
			return 7;
		case 'Aug':
			return 8;
		case 'Sep':
			return 9;
		case 'Oct':
			return 10;
		case 'Nov':
			return 11;
		default:
			return 12;
	}
};
var $selm$time$Date$daysFromCivil = F3(
	function (y0, m, d) {
		var mAdj = (m > 2) ? (m - 3) : (m + 9);
		var doy = (((((153 * mAdj) + 2) / 5) | 0) + d) - 1;
		var y1 = (m <= 2) ? (y0 - 1) : y0;
		var era = (y1 >= 0) ? ((y1 / 400) | 0) : (((y1 - 399) / 400) | 0);
		var yoe = y1 - (era * 400);
		var doe = (((yoe * 365) + ((yoe / 4) | 0)) - ((yoe / 100) | 0)) + doy;
		return ((era * 146097) + doe) - 719468;
	});
var $selm$time$Date$fromCalendarDate = F3(
	function (y, m, d) {
		return $selm$time$Date$Date(
			A3(
				$selm$time$Date$daysFromCivil,
				y,
				$selm$time$Date$monthToInt(m),
				d));
	});
var $selm$time$NaiveDateTime$toParts = function (_v0) {
	var ms = _v0.a;
	var days = (ms >= 0) ? ((ms / 86400000) | 0) : (((ms - 86399999) / 86400000) | 0);
	var date = A2(
		$selm$time$Date$addDays,
		days,
		A3($selm$time$Date$fromCalendarDate, 1970, $selm$time$Time$Jan, 1));
	var tod = ms - (days * 86400000);
	var hour = (tod / 3600000) | 0;
	var afterHour = tod - (hour * 3600000);
	var minute = (afterHour / 60000) | 0;
	var afterMinute = afterHour - (minute * 60000);
	var second = (afterMinute / 1000) | 0;
	var millis = afterMinute - (second * 1000);
	return {
		day: $selm$time$Date$day(date),
		hour: hour,
		year: $selm$time$Date$year(date),
		month: $selm$time$Date$month(date),
		millis: millis,
		minute: minute,
		second: second
	};
};
var $selm$time$Time$Posix = function (a) {
	return {$: 'Posix', a: a};
};
var $selm$time$Time$millisToPosix = $selm$time$Time$Posix;
var $selm$time$Date$toPosix = F2(
	function (zone, _v0) {
		var days = _v0.a;
		var midnightUtc = days * 86400000;
		var guess = $selm$time$Time$millisToPosix(midnightUtc);
		var offset = A2($selm$time$Time$toOffset, zone, guess);
		var adjusted = $selm$time$Time$millisToPosix(midnightUtc - (offset * 60000));
		var offset2 = A2($selm$time$Time$toOffset, zone, adjusted);
		return $selm$time$Time$millisToPosix(midnightUtc - (offset2 * 60000));
	});
var $selm$time$NaiveDateTime$NaiveDateTime = function (a) {
	return {$: 'NaiveDateTime', a: a};
};
var $selm$time$NaiveDateTime$timeOfDayMillis = function (parts) {
	return (((((parts.hour * 60) + parts.minute) * 60) + parts.second) * 1000) + parts.millis;
};
var $selm$time$NaiveDateTime$toPosix = F2(
	function (zone, _v0) {
		var localMs = _v0.a;
		var parts = $selm$time$NaiveDateTime$toParts(
			$selm$time$NaiveDateTime$NaiveDateTime(localMs));
		var date = A3($selm$time$Date$fromCalendarDate, parts.year, parts.month, parts.day);
		var midnight = A2($selm$time$Date$toPosix, zone, date);
		var candidate = $selm$time$Time$millisToPosix(
			$selm$time$Time$posixToMillis(midnight) + $selm$time$NaiveDateTime$timeOfDayMillis(parts));
		var ok = _Utils_eq(
			A2($selm$time$Time$toYear, zone, candidate),
			parts.year) && (_Utils_eq(
			A2($selm$time$Time$toMonth, zone, candidate),
			parts.month) && (_Utils_eq(
			A2($selm$time$Time$toDay, zone, candidate),
			parts.day) && (_Utils_eq(
			A2($selm$time$Time$toHour, zone, candidate),
			parts.hour) && (_Utils_eq(
			A2($selm$time$Time$toMinute, zone, candidate),
			parts.minute) && (_Utils_eq(
			A2($selm$time$Time$toSecond, zone, candidate),
			parts.second) && _Utils_eq(
			A2($selm$time$Time$toMillis, zone, candidate),
			parts.millis))))));
		return ok ? $selm$core$Result$Ok(candidate) : $selm$core$Result$Err('local time is missing or ambiguous in this zone');
	});
var $selm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $selm$time$Date$diffDays = F2(
	function (_v0, _v1) {
		var from = _v0.a;
		var to = _v1.a;
		return to - from;
	});
var $selm$time$NaiveDateTime$isLeapYear = function (y) {
	return (!A2($selm$core$Basics$modBy, 400, y)) || ((!(!A2($selm$core$Basics$modBy, 100, y))) && (!A2($selm$core$Basics$modBy, 4, y)));
};
var $selm$time$NaiveDateTime$daysInMonth = F2(
	function (y, m) {
		switch (m.$) {
			case 'Jan':
				return 31;
			case 'Feb':
				return $selm$time$NaiveDateTime$isLeapYear(y) ? 29 : 28;
			case 'Mar':
				return 31;
			case 'Apr':
				return 30;
			case 'May':
				return 31;
			case 'Jun':
				return 30;
			case 'Jul':
				return 31;
			case 'Aug':
				return 31;
			case 'Sep':
				return 30;
			case 'Oct':
				return 31;
			case 'Nov':
				return 30;
			default:
				return 31;
		}
	});
var $selm$time$NaiveDateTime$fromParts = function (parts) {
	if ((parts.hour < 0) || ((parts.hour > 23) || ((parts.minute < 0) || ((parts.minute > 59) || ((parts.second < 0) || ((parts.second > 59) || ((parts.millis < 0) || ((parts.millis > 999) || ((parts.day < 1) || (_Utils_cmp(
		parts.day,
		A2($selm$time$NaiveDateTime$daysInMonth, parts.year, parts.month)) > 0)))))))))) {
		return $selm$core$Maybe$Nothing;
	} else {
		var date = A3($selm$time$Date$fromCalendarDate, parts.year, parts.month, parts.day);
		var dayMillis = A2(
			$selm$time$Date$diffDays,
			A3($selm$time$Date$fromCalendarDate, 1970, $selm$time$Time$Jan, 1),
			date) * 86400000;
		var tod = (((((parts.hour * 60) + parts.minute) * 60) + parts.second) * 1000) + parts.millis;
		return $selm$core$Maybe$Just(
			$selm$time$NaiveDateTime$NaiveDateTime(dayMillis + tod));
	}
};
var $selm$parser$Parser$Advanced$consumeBase = _Parser_consumeBase;
var $selm$parser$Parser$Advanced$bumpOffset = F2(
	function (newOffset, s) {
		return {col: s.col + (newOffset - s.offset), row: s.row, src: s.src, indent: s.indent, offset: newOffset, context: s.context};
	});
var $selm$parser$Parser$Advanced$finalizeInt = F5(
	function (invalid, handler, startOffset, _v0, s) {
		var endOffset = _v0.a;
		var n = _v0.b;
		if (handler.$ === 'Err') {
			var x = handler.a;
			return A2(
				$selm$parser$Parser$Advanced$Bad,
				true,
				A2($selm$parser$Parser$Advanced$fromState, s, x));
		} else {
			var toValue = handler.a;
			return _Utils_eq(startOffset, endOffset) ? A2(
				$selm$parser$Parser$Advanced$Bad,
				_Utils_cmp(s.offset, startOffset) < 0,
				A2($selm$parser$Parser$Advanced$fromState, s, invalid)) : A3(
				$selm$parser$Parser$Advanced$Good,
				true,
				toValue(n),
				A2($selm$parser$Parser$Advanced$bumpOffset, endOffset, s));
		}
	});
var $selm$parser$Parser$Advanced$isAsciiCode = _Parser_isAsciiCode;
var $selm$parser$Parser$Advanced$consumeBase16 = _Parser_consumeBase16;
var $selm$core$String$toFloat = _String_toFloat;
var $selm$parser$Parser$Advanced$fromInfo = F4(
	function (row, col, x, context) {
		return A2(
			$selm$parser$Parser$Advanced$AddRight,
			$selm$parser$Parser$Advanced$Empty,
			A4($selm$parser$Parser$Advanced$DeadEnd, row, col, x, context));
	});
var $selm$parser$Parser$Advanced$chompBase10 = _Parser_chompBase10;
var $selm$parser$Parser$Advanced$consumeExp = F2(
	function (offset, src) {
		if (A3($selm$parser$Parser$Advanced$isAsciiCode, 101, offset, src) || A3($selm$parser$Parser$Advanced$isAsciiCode, 69, offset, src)) {
			var eOffset = offset + 1;
			var expOffset = (A3($selm$parser$Parser$Advanced$isAsciiCode, 43, eOffset, src) || A3($selm$parser$Parser$Advanced$isAsciiCode, 45, eOffset, src)) ? (eOffset + 1) : eOffset;
			var newOffset = A2($selm$parser$Parser$Advanced$chompBase10, expOffset, src);
			return _Utils_eq(expOffset, newOffset) ? (-newOffset) : newOffset;
		} else {
			return offset;
		}
	});
var $selm$parser$Parser$Advanced$consumeDotAndExp = F2(
	function (offset, src) {
		return A3($selm$parser$Parser$Advanced$isAsciiCode, 46, offset, src) ? A2(
			$selm$parser$Parser$Advanced$consumeExp,
			A2($selm$parser$Parser$Advanced$chompBase10, offset + 1, src),
			src) : A2($selm$parser$Parser$Advanced$consumeExp, offset, src);
	});
var $selm$parser$Parser$Advanced$finalizeFloat = F6(
	function (invalid, expecting, intSettings, floatSettings, intPair, s) {
		var intOffset = intPair.a;
		var floatOffset = A2($selm$parser$Parser$Advanced$consumeDotAndExp, intOffset, s.src);
		if (floatOffset < 0) {
			return A2(
				$selm$parser$Parser$Advanced$Bad,
				true,
				A4($selm$parser$Parser$Advanced$fromInfo, s.row, s.col - (floatOffset + s.offset), invalid, s.context));
		} else {
			if (_Utils_eq(s.offset, floatOffset)) {
				return A2(
					$selm$parser$Parser$Advanced$Bad,
					false,
					A2($selm$parser$Parser$Advanced$fromState, s, expecting));
			} else {
				if (_Utils_eq(intOffset, floatOffset)) {
					return A5($selm$parser$Parser$Advanced$finalizeInt, invalid, intSettings, s.offset, intPair, s);
				} else {
					if (floatSettings.$ === 'Err') {
						var x = floatSettings.a;
						return A2(
							$selm$parser$Parser$Advanced$Bad,
							true,
							A2($selm$parser$Parser$Advanced$fromState, s, invalid));
					} else {
						var toValue = floatSettings.a;
						var _v1 = $selm$core$String$toFloat(
							A3($selm$core$String$slice, s.offset, floatOffset, s.src));
						if (_v1.$ === 'Nothing') {
							return A2(
								$selm$parser$Parser$Advanced$Bad,
								true,
								A2($selm$parser$Parser$Advanced$fromState, s, invalid));
						} else {
							var n = _v1.a;
							return A3(
								$selm$parser$Parser$Advanced$Good,
								true,
								toValue(n),
								A2($selm$parser$Parser$Advanced$bumpOffset, floatOffset, s));
						}
					}
				}
			}
		}
	});
var $selm$parser$Parser$Advanced$number = function (c) {
	return $selm$parser$Parser$Advanced$Parser(
		function (s) {
			if (A3($selm$parser$Parser$Advanced$isAsciiCode, 48, s.offset, s.src)) {
				var zeroOffset = s.offset + 1;
				var baseOffset = zeroOffset + 1;
				return A3($selm$parser$Parser$Advanced$isAsciiCode, 120, zeroOffset, s.src) ? A5(
					$selm$parser$Parser$Advanced$finalizeInt,
					c.invalid,
					c.hex,
					baseOffset,
					A2($selm$parser$Parser$Advanced$consumeBase16, baseOffset, s.src),
					s) : (A3($selm$parser$Parser$Advanced$isAsciiCode, 111, zeroOffset, s.src) ? A5(
					$selm$parser$Parser$Advanced$finalizeInt,
					c.invalid,
					c.octal,
					baseOffset,
					A3($selm$parser$Parser$Advanced$consumeBase, 8, baseOffset, s.src),
					s) : (A3($selm$parser$Parser$Advanced$isAsciiCode, 98, zeroOffset, s.src) ? A5(
					$selm$parser$Parser$Advanced$finalizeInt,
					c.invalid,
					c.binary,
					baseOffset,
					A3($selm$parser$Parser$Advanced$consumeBase, 2, baseOffset, s.src),
					s) : A6(
					$selm$parser$Parser$Advanced$finalizeFloat,
					c.invalid,
					c.expecting,
					c._int,
					c._float,
					_Utils_Tuple2(zeroOffset, 0),
					s)));
			} else {
				return A6(
					$selm$parser$Parser$Advanced$finalizeFloat,
					c.invalid,
					c.expecting,
					c._int,
					c._float,
					A3($selm$parser$Parser$Advanced$consumeBase, 10, s.offset, s.src),
					s);
			}
		});
};
var $selm$parser$Parser$Advanced$int = F2(
	function (expecting, invalid) {
		return $selm$parser$Parser$Advanced$number(
			{
				hex: $selm$core$Result$Err(invalid),
				_int: $selm$core$Result$Ok($selm$core$Basics$identity),
				_float: $selm$core$Result$Err(invalid),
				octal: $selm$core$Result$Err(invalid),
				binary: $selm$core$Result$Err(invalid),
				invalid: invalid,
				expecting: expecting
			});
	});
var $selm$parser$Parser$ExpectingInt = {$: 'ExpectingInt'};
var $selm$parser$Parser$int = A2($selm$parser$Parser$Advanced$int, $selm$parser$Parser$ExpectingInt, $selm$parser$Parser$ExpectingInt);
var $author$project$ArticlesData$UtcParts = F7(
	function (year, month, day, hour, minute, second, millis) {
		return {day: day, hour: hour, year: year, month: month, millis: millis, minute: minute, second: second};
	});
var $author$project$ArticlesData$monthFromInt = function (n) {
	switch (n) {
		case 1:
			return $selm$core$Maybe$Just($selm$time$Time$Jan);
		case 2:
			return $selm$core$Maybe$Just($selm$time$Time$Feb);
		case 3:
			return $selm$core$Maybe$Just($selm$time$Time$Mar);
		case 4:
			return $selm$core$Maybe$Just($selm$time$Time$Apr);
		case 5:
			return $selm$core$Maybe$Just($selm$time$Time$May);
		case 6:
			return $selm$core$Maybe$Just($selm$time$Time$Jun);
		case 7:
			return $selm$core$Maybe$Just($selm$time$Time$Jul);
		case 8:
			return $selm$core$Maybe$Just($selm$time$Time$Aug);
		case 9:
			return $selm$core$Maybe$Just($selm$time$Time$Sep);
		case 10:
			return $selm$core$Maybe$Just($selm$time$Time$Oct);
		case 11:
			return $selm$core$Maybe$Just($selm$time$Time$Nov);
		case 12:
			return $selm$core$Maybe$Just($selm$time$Time$Dec);
		default:
			return $selm$core$Maybe$Nothing;
	}
};
var $author$project$ArticlesData$monthParser = A2(
	$selm$parser$Parser$andThen,
	function (n) {
		var _v0 = $author$project$ArticlesData$monthFromInt(n);
		if (_v0.$ === 'Just') {
			var value = _v0.a;
			return $selm$parser$Parser$succeed(value);
		} else {
			return $selm$parser$Parser$problem('month out of range');
		}
	},
	$selm$parser$Parser$int);
var $author$project$ArticlesData$optionalFraction = $selm$parser$Parser$oneOf(
	_List_fromArray(
		[
			A2(
			$selm$parser$Parser$ignorer,
			A2(
				$selm$parser$Parser$ignorer,
				$selm$parser$Parser$succeed(_Utils_Tuple0),
				$selm$parser$Parser$symbol('.')),
			$selm$parser$Parser$chompWhile($selm$core$Char$isDigit)),
			$selm$parser$Parser$succeed(_Utils_Tuple0)
		]));
var $author$project$ArticlesData$sqliteUtc = A2(
	$selm$parser$Parser$keeper,
	A2(
		$selm$parser$Parser$keeper,
		A2(
			$selm$parser$Parser$keeper,
			A2(
				$selm$parser$Parser$keeper,
				A2(
					$selm$parser$Parser$keeper,
					A2(
						$selm$parser$Parser$keeper,
						A2(
							$selm$parser$Parser$keeper,
							$selm$parser$Parser$succeed($author$project$ArticlesData$UtcParts),
							A2(
								$selm$parser$Parser$ignorer,
								$selm$parser$Parser$int,
								$selm$parser$Parser$symbol('-'))),
						A2(
							$selm$parser$Parser$ignorer,
							$author$project$ArticlesData$monthParser,
							$selm$parser$Parser$symbol('-'))),
					A2(
						$selm$parser$Parser$ignorer,
						$selm$parser$Parser$int,
						$selm$parser$Parser$symbol(' '))),
				A2(
					$selm$parser$Parser$ignorer,
					$selm$parser$Parser$int,
					$selm$parser$Parser$symbol(':'))),
			A2(
				$selm$parser$Parser$ignorer,
				$selm$parser$Parser$int,
				$selm$parser$Parser$symbol(':'))),
		A2($selm$parser$Parser$ignorer, $selm$parser$Parser$int, $author$project$ArticlesData$optionalFraction)),
	A2(
		$selm$parser$Parser$ignorer,
		$selm$parser$Parser$succeed(0),
		$selm$parser$Parser$end));
var $author$project$ArticlesData$posixFromSqliteUtc = function (raw) {
	return A2(
		$selm$core$Maybe$andThen,
		A2(
			$selm$core$Basics$composeR,
			$selm$time$NaiveDateTime$toPosix($selm$time$Time$utc),
			$selm$core$Result$toMaybe),
		A2(
			$selm$core$Maybe$andThen,
			$selm$time$NaiveDateTime$fromParts,
			$selm$core$Result$toMaybe(
				A2(
					$selm$parser$Parser$run,
					$author$project$ArticlesData$sqliteUtc,
					$selm$core$String$trim(raw)))));
};
var $author$project$ArticlesData$toIso8601Utc = function (raw) {
	var _v0 = $author$project$ArticlesData$posixFromSqliteUtc(raw);
	if (_v0.$ === 'Just') {
		var posix = _v0.a;
		return A3($selm$time$Time$format, '%Y-%m-%dT%H:%M:%SZ', $selm$time$Time$utc, posix);
	} else {
		return raw;
	}
};
var $author$project$ArticlesData$formatDateTime = function (raw) {
	var _v0 = $author$project$ArticlesData$posixFromSqliteUtc(raw);
	if (_v0.$ === 'Just') {
		var posix = _v0.a;
		return A3($selm$time$Time$format, '%B %d, %Y at %I:%M %p UTC', $selm$time$Time$utc, posix);
	} else {
		return raw;
	}
};
var $author$project$Pages$Article$commentView = function (comment) {
	return A2(
		$selm$html$Html$article,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('comment')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$header,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('comment-meta')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$span,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$class('comment-author')
							]),
						_List_fromArray(
							[
								$selm$html$Html$text(comment.author)
							])),
						A3(
						$selm$html$Html$node,
						'time',
						_List_fromArray(
							[
								A2(
								$selm$html$Html$Attributes$attribute,
								'datetime',
								$author$project$ArticlesData$toIso8601Utc(comment.createdAt))
							]),
						_List_fromArray(
							[
								$selm$html$Html$text(
								$author$project$ArticlesData$formatDateTime(comment.createdAt))
							]))
					])),
				A2(
				$selm$html$Html$p,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('comment-body')
					]),
				_List_fromArray(
					[
						$selm$html$Html$text(comment.body)
					]))
			]));
};
var $author$project$Pages$Article$commentsList = function (comments) {
	return A2(
		$selm$html$Html$div,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('comments-list')
			]),
		function () {
			if (!comments.b) {
				return _List_fromArray(
					[
						A2(
						$selm$html$Html$p,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$class('comments-empty')
							]),
						_List_fromArray(
							[
								$selm$html$Html$text('No comments yet.')
							]))
					]);
			} else {
				return A2($selm$core$List$map, $author$project$Pages$Article$commentView, comments);
			}
		}());
};
var $author$project$Pages$Article$commentsSection = F3(
	function (articleId, comments, notice) {
		return A2(
			$selm$html$Html$section,
			_List_fromArray(
				[
					$selm$html$Html$Attributes$class('comments'),
					$selm$html$Html$Attributes$id('comments')
				]),
			_List_fromArray(
				[
					A2(
					$selm$html$Html$h2,
					_List_Nil,
					_List_fromArray(
						[
							$selm$html$Html$text('Comments')
						])),
					$author$project$Pages$Article$noticeView(notice),
					$author$project$Pages$Article$commentsList(comments),
					A2(
					$selm$html$Html$form,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$class('comment-form'),
							$selm$html$Html$Attributes$method('post'),
							$selm$html$Html$Attributes$action('/articles/' + articleId)
						]),
					_List_fromArray(
						[
							A2(
							$selm$html$Html$label,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$for('comment-author')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text('Name')
								])),
							A2(
							$selm$html$Html$input,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$id('comment-author'),
									$selm$html$Html$Attributes$name('author'),
									$selm$html$Html$Attributes$type_('text'),
									A2($selm$html$Html$Attributes$attribute, 'required', ''),
									A2($selm$html$Html$Attributes$attribute, 'maxlength', '80'),
									A2($selm$html$Html$Attributes$attribute, 'autocomplete', 'nickname')
								]),
							_List_Nil),
							A2(
							$selm$html$Html$label,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$for('comment-body')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text('Comment')
								])),
							A2(
							$selm$html$Html$textarea,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$id('comment-body'),
									$selm$html$Html$Attributes$name('body'),
									A2($selm$html$Html$Attributes$attribute, 'required', ''),
									A2($selm$html$Html$Attributes$attribute, 'rows', '4'),
									A2($selm$html$Html$Attributes$attribute, 'maxlength', '4000')
								]),
							_List_Nil),
							A2(
							$selm$html$Html$p,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('comments-note')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text('Comments are public. Name and text are stored; IPs are hashed for rate limiting and not kept raw. See the '),
									A2(
									$selm$html$Html$a,
									_List_fromArray(
										[
											$selm$html$Html$Attributes$href('/privacy')
										]),
									_List_fromArray(
										[
											$selm$html$Html$text('privacy notice')
										])),
									$selm$html$Html$text('.')
								])),
							A2(
							$selm$html$Html$button,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$type_('submit')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text('Post comment')
								]))
						]))
				]));
	});
var $author$project$Pages$Article$page = F3(
	function (post, comments, notice) {
		return A2(
			$author$project$Layout$layout,
			{path: 'articles/' + (post.id + '.html'), title: post.title, type_: $author$project$OpenGraph$Article, description: post.description},
			A2(
				$selm$html$Html$article,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('prose')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$p,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$class('back')
							]),
						_List_fromArray(
							[
								A2(
								$selm$html$Html$a,
								_List_fromArray(
									[
										$selm$html$Html$Attributes$href('/articles')
									]),
								_List_fromArray(
									[
										$selm$html$Html$text('← Articles')
									]))
							])),
						A2(
						$selm$html$Html$h1,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text(post.title)
							])),
						A3(
						$selm$html$Html$node,
						'time',
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text(
								$author$project$ArticlesData$formatDate(post.date))
							])),
						A2(
						$selm$html$Html$div,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$class('article-body')
							]),
						_List_fromArray(
							[
								$author$project$Markdown$toHtml(post.body)
							])),
						A3($author$project$Pages$Article$commentsSection, post.id, comments, notice)
					])));
	});
var $selm$server$Server$callMap = _Server_callMap;
var $selm$json$Json$Decode$int = _Json_decodeInt;
var $selm$json$Json$Encode$int = _Json_wrap;
var $selm$json$Json$Decode$string = _Json_decodeString;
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
var $selm$server$Database$Sql$query = _Server_sqlQuery;
var $selm$json$Json$Decode$decodeValue = _Json_run;
var $selm$json$Json$Decode$map4 = _Json_map4;
var $selm$json$Json$Decode$field = _Json_decodeField;
var $author$project$Comments$lineDecoder = A5(
	$selm$json$Json$Decode$map4,
	F4(
		function (id, author, createdAt, body) {
			return $selm$core$String$fromInt(id) + ('\u0009' + (author + ('\u0009' + (createdAt + ('\u0009' + body)))));
		}),
	A2($selm$json$Json$Decode$field, 'id', $selm$json$Json$Decode$int),
	A2($selm$json$Json$Decode$field, 'author', $selm$json$Json$Decode$string),
	A2($selm$json$Json$Decode$field, 'created_at', $selm$json$Json$Decode$string),
	A2($selm$json$Json$Decode$field, 'body', $selm$json$Json$Decode$string));
var $author$project$Comments$decodeLines = F2(
	function (rows, acc) {
		decodeLines:
		while (true) {
			if (!rows.b) {
				return $selm$core$Result$Ok(
					$selm$core$List$reverse(acc));
			} else {
				var row = rows.a;
				var rest = rows.b;
				var _v1 = A2($selm$json$Json$Decode$decodeValue, $author$project$Comments$lineDecoder, row);
				if (_v1.$ === 'Ok') {
					var line = _v1.a;
					var $temp$rows = rest,
						$temp$acc = A2($selm$core$List$cons, line, acc);
					rows = $temp$rows;
					acc = $temp$acc;
					continue decodeLines;
				} else {
					var err = _v1.a;
					return $selm$core$Result$Err(
						$selm$json$Json$Decode$errorToString(err));
				}
			}
		}
	});
var $author$project$Comments$listLines = function (articleId) {
	return A2(
		$author$project$Comments$seq,
		$author$project$Comments$ensure(_Utils_Tuple0),
		A2(
			$author$project$Comments$decodeLines,
			A2(
				$selm$server$Database$Sql$query,
				'SELECT id, author, body, created_at FROM comments WHERE article_id = ? ORDER BY created_at DESC',
				_List_fromArray(
					[
						$selm$json$Json$Encode$string(articleId)
					])),
			_List_Nil));
};
var $author$project$Comments$recentCount = F2(
	function (articleId, clientHash) {
		return A2(
			$author$project$Comments$seq,
			$author$project$Comments$ensure(_Utils_Tuple0),
			function () {
				var _v0 = A2(
					$selm$server$Database$Sql$query,
					'SELECT COUNT(*) AS n FROM comments WHERE article_id = ? AND client_hash = ? AND created_at > datetime(\u0027now\u0027, \u0027-1 hour\u0027)',
					_List_fromArray(
						[
							$selm$json$Json$Encode$string(articleId),
							$selm$json$Json$Encode$string(clientHash)
						]));
				if (_v0.b) {
					var row = _v0.a;
					var _v1 = A2(
						$selm$json$Json$Decode$decodeValue,
						A2($selm$json$Json$Decode$field, 'n', $selm$json$Json$Decode$int),
						row);
					if (_v1.$ === 'Ok') {
						var n = _v1.a;
						return $selm$core$Result$Ok(n);
					} else {
						var err = _v1.a;
						return $selm$core$Result$Err(
							$selm$json$Json$Decode$errorToString(err));
					}
				} else {
					return $selm$core$Result$Ok(0);
				}
			}());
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
var $author$project$Pages$Article$NoNotice = {$: 'NoNotice'};
var $selm$server$Server$html = _Server_html;
var $selm$html$Html$toDocument = _VirtualDom_toDocument;
var $author$project$Main$htmlPage = function (view) {
	return A2(
		$selm$server$Server$html,
		200,
		$selm$html$Html$toDocument(view));
};
var $author$project$Pages$Article$parseCommentLine = function (line) {
	var _v0 = A2($selm$core$String$split, '\u0009', line);
	if ((_v0.b && _v0.b.b) && _v0.b.b.b) {
		var id = _v0.a;
		var _v1 = _v0.b;
		var author = _v1.a;
		var _v2 = _v1.b;
		var createdAt = _v2.a;
		var bodyParts = _v2.b;
		return ((id === '') || (author === '')) ? $selm$core$Maybe$Nothing : $selm$core$Maybe$Just(
			{
				id: id,
				body: A2($selm$core$String$join, '\u0009', bodyParts),
				author: author,
				createdAt: createdAt
			});
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $author$project$Pages$Article$parseComments = function (raw) {
	return A2(
		$selm$core$List$filterMap,
		$author$project$Pages$Article$parseCommentLine,
		A2($selm$core$String$split, '\u000A', raw));
};
var $author$project$Main$articleGet = function (post) {
	return A4(
		$selm$server$Server$callMap,
		$author$project$CommentBox$subject,
		5000,
		function (r) {
			return A2($author$project$CommentBox$List, post.id, r);
		},
		function (raw) {
			return $author$project$Main$htmlPage(
				A3(
					$author$project$Pages$Article$page,
					post,
					$author$project$Pages$Article$parseComments(raw),
					$author$project$Pages$Article$NoNotice));
		});
};
var $selm$fetch$Fetch$bodyText = _Fetch_bodyText;
var $selm$server$Server$bodyText = $selm$fetch$Fetch$bodyText;
var $author$project$Pages$Article$BadRequest = function (a) {
	return {$: 'BadRequest', a: a};
};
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
var $author$project$Main$connectingIp = function (request) {
	var _v0 = A2($selm$server$Server$requestHeader, request, 'cf-connecting-ip');
	if (_v0.$ === 'Just') {
		var ip = _v0.a;
		var trimmed = $selm$core$String$trim(ip);
		return (trimmed === '') ? 'unknown' : trimmed;
	} else {
		return 'unknown';
	}
};
var $selm$server$Server$Env$get = _Server_envGet;
var $author$project$Main$configuredSecret = function (value) {
	var trimmed = $selm$core$String$trim(value);
	return ((trimmed === '') || (trimmed === 'change-me')) ? $selm$core$Maybe$Nothing : $selm$core$Maybe$Just(trimmed);
};
var $author$project$Main$rateLimitPepper = function (_v0) {
	var _v1 = $selm$server$Server$Env$get('RATE_LIMIT_PEPPER');
	if (_v1.$ === 'Just') {
		var value = _v1.a;
		return $author$project$Main$configuredSecret(value);
	} else {
		var _v2 = $selm$server$Server$Env$get('SELM_MAILBOX_TOKEN');
		if (_v2.$ === 'Just') {
			var value = _v2.a;
			return $author$project$Main$configuredSecret(value);
		} else {
			return $selm$core$Maybe$Nothing;
		}
	}
};
var $author$project$Main$hashClient = function (request) {
	var pepper = A2(
		$selm$core$Maybe$withDefault,
		'unavailable',
		$author$project$Main$rateLimitPepper(_Utils_Tuple0));
	var payload = pepper + (':' + $author$project$Main$connectingIp(request));
	return $selm$hash$Hash$toHex(
		$selm$hash$Hash$sha256(
			$selm$bytes$Bytes$Encode$encode(
				$selm$bytes$Bytes$Encode$string(payload))));
};
var $author$project$Pages$Article$Failed = function (a) {
	return {$: 'Failed', a: a};
};
var $author$project$Pages$Article$Posted = {$: 'Posted'};
var $author$project$Pages$Article$RateLimited = {$: 'RateLimited'};
var $author$project$Main$articleWithNotice = F2(
	function (post, notice) {
		return A4(
			$selm$server$Server$callMap,
			$author$project$CommentBox$subject,
			5000,
			function (r) {
				return A2($author$project$CommentBox$List, post.id, r);
			},
			function (raw) {
				return $author$project$Main$htmlPage(
					A3(
						$author$project$Pages$Article$page,
						post,
						$author$project$Pages$Article$parseComments(raw),
						notice));
			});
	});
var $author$project$Main$mapAddThenRender = F2(
	function (post, msg) {
		return (msg === 'rate_limited') ? A2($author$project$Main$articleWithNotice, post, $author$project$Pages$Article$RateLimited) : (A2($selm$core$String$startsWith, 'created:', msg) ? A2($author$project$Main$articleWithNotice, post, $author$project$Pages$Article$Posted) : A2(
			$author$project$Main$articleWithNotice,
			post,
			$author$project$Pages$Article$Failed('Could not save your comment. Please try again.')));
	});
var $selm$core$String$replace = F3(
	function (before, after, string) {
		return A2(
			$selm$core$String$join,
			after,
			A2($selm$core$String$split, before, string));
	});
var $author$project$Main$percentDecode = function (value) {
	return A3(
		$selm$core$String$replace,
		'%25',
		'%',
		A3(
			$selm$core$String$replace,
			'%3D',
			'=',
			A3(
				$selm$core$String$replace,
				'%26',
				'&',
				A3(
					$selm$core$String$replace,
					'%40',
					'@',
					A3(
						$selm$core$String$replace,
						'%2F',
						'/',
						A3(
							$selm$core$String$replace,
							'%29',
							')',
							A3(
								$selm$core$String$replace,
								'%28',
								'(',
								A3(
									$selm$core$String$replace,
									'%21',
									'!',
									A3(
										$selm$core$String$replace,
										'%3F',
										'?',
										A3(
											$selm$core$String$replace,
											'%3B',
											';',
											A3(
												$selm$core$String$replace,
												'%3A',
												':',
												A3(
													$selm$core$String$replace,
													'%2C',
													',',
													A3(
														$selm$core$String$replace,
														'%22',
														'\u0022',
														A3(
															$selm$core$String$replace,
															'%27',
															'\u0027',
															A3(
																$selm$core$String$replace,
																'%20',
																' ',
																A3(
																	$selm$core$String$replace,
																	'%0D',
																	'',
																	A3($selm$core$String$replace, '%0A', '\u000A', value)))))))))))))))));
};
var $author$project$Main$formField = F2(
	function (name, raw) {
		var prefix = name + '=';
		var _v0 = A2(
			$selm$core$List$filterMap,
			function (pair) {
				return A2($selm$core$String$startsWith, prefix, pair) ? $selm$core$Maybe$Just(
					$author$project$Main$percentDecode(
						A2(
							$selm$core$String$dropLeft,
							$selm$core$String$length(prefix),
							pair))) : $selm$core$Maybe$Nothing;
			},
			A2($selm$core$String$split, '&', raw));
		if (_v0.b) {
			var value = _v0.a;
			return $selm$core$String$trim(
				A3($selm$core$String$replace, '+', ' ', value));
		} else {
			return '';
		}
	});
var $author$project$Main$parseFormComment = function (raw) {
	return _Utils_Tuple2(
		A2($author$project$Main$formField, 'author', raw),
		A2($author$project$Main$formField, 'body', raw));
};
var $selm$fetch$Fetch$url = _Fetch_url;
var $selm$server$Server$url = $selm$fetch$Fetch$url;
var $author$project$Main$requestOrigin = function (request) {
	var fromUrl = function () {
		var _v0 = A2(
			$selm$core$String$split,
			'/',
			$selm$server$Server$url(request));
		if (((_v0.b && _v0.b.b) && (_v0.b.a === '')) && _v0.b.b.b) {
			var scheme = _v0.a;
			var _v1 = _v0.b;
			var _v2 = _v1.b;
			var host = _v2.a;
			return ((scheme === 'http:') || (scheme === 'https:')) ? _List_fromArray(
				[
					A2($selm$core$String$dropRight, 1, scheme) + ('://' + host)
				]) : _List_Nil;
		} else {
			return _List_Nil;
		}
	}();
	return A2(
		$selm$core$List$filter,
		function (origin) {
			return origin !== '';
		},
		A2($selm$core$List$cons, $author$project$SiteMeta$baseUrl, fromUrl));
};
var $author$project$Main$sameSiteCommentPost = function (request) {
	var allowed = $author$project$Main$requestOrigin(request);
	var _v0 = A2($selm$server$Server$requestHeader, request, 'origin');
	if (_v0.$ === 'Just') {
		var origin = _v0.a;
		return A2(
			$selm$core$List$member,
			$selm$core$String$trim(origin),
			allowed);
	} else {
		var _v1 = A2($selm$server$Server$requestHeader, request, 'referer');
		if (_v1.$ === 'Just') {
			var referer = _v1.a;
			return A2(
				$selm$core$List$any,
				function (origin) {
					return A2($selm$core$String$startsWith, origin + '/', referer) || _Utils_eq(referer, origin);
				},
				allowed);
		} else {
			return false;
		}
	}
};
var $author$project$Main$articlePost = F2(
	function (request, post) {
		var _v0 = $author$project$Main$parseFormComment(
			$selm$server$Server$bodyText(request));
		var author = _v0.a;
		var body = _v0.b;
		return (!$author$project$Main$sameSiteCommentPost(request)) ? A2(
			$author$project$Main$articleWithNotice,
			post,
			$author$project$Pages$Article$BadRequest('Comment must be posted from this site.')) : (_Utils_eq(
			$author$project$Main$rateLimitPepper(_Utils_Tuple0),
			$selm$core$Maybe$Nothing) ? A2(
			$author$project$Main$articleWithNotice,
			post,
			$author$project$Pages$Article$BadRequest('Comments are temporarily unavailable.')) : (($selm$core$String$isEmpty(author) || $selm$core$String$isEmpty(body)) ? A2(
			$author$project$Main$articleWithNotice,
			post,
			$author$project$Pages$Article$BadRequest('Name and comment are required.')) : (($selm$core$String$length(author) > 80) ? A2(
			$author$project$Main$articleWithNotice,
			post,
			$author$project$Pages$Article$BadRequest('Name is too long.')) : (($selm$core$String$length(body) > 4000) ? A2(
			$author$project$Main$articleWithNotice,
			post,
			$author$project$Pages$Article$BadRequest('Comment is too long.')) : A4(
			$selm$server$Server$callMap,
			$author$project$CommentBox$subject,
			5000,
			function (r) {
				return A5(
					$author$project$CommentBox$Add,
					post.id,
					author,
					body,
					$author$project$Main$hashClient(request),
					r);
			},
			function (msg) {
				return A2($author$project$Main$mapAddThenRender, post, msg);
			})))));
	});
var $author$project$Rss$escape = function (text) {
	return A3(
		$selm$core$String$replace,
		'\u0027',
		'&apos;',
		A3(
			$selm$core$String$replace,
			'\u0022',
			'&quot;',
			A3(
				$selm$core$String$replace,
				'>',
				'&gt;',
				A3(
					$selm$core$String$replace,
					'<',
					'&lt;',
					A3($selm$core$String$replace, '&', '&amp;', text)))));
};
var $author$project$Rss$itemXml = function (item) {
	var pub = function () {
		var _v0 = item.pubDate;
		if (_v0.$ === 'Just') {
			var date = _v0.a;
			return '\u000A      <pubDate>' + ($author$project$Rss$escape(date) + '</pubDate>');
		} else {
			return '';
		}
	}();
	return '\u000A    <item>\u000A      <title>' + ($author$project$Rss$escape(item.title) + ('</title>\u000A      <link>' + ($author$project$Rss$escape(item.link) + ('</link>\u000A      <guid>' + ($author$project$Rss$escape(item.link) + ('</guid>\u000A      <description>' + ($author$project$Rss$escape(item.description) + ('</description>' + (pub + '\u000A    </item>')))))))));
};
var $author$project$Rss$feed = function (channel) {
	var language = function () {
		var _v0 = channel.language;
		if (_v0.$ === 'Just') {
			var code = _v0.a;
			return '\u000A    <language>' + ($author$project$Rss$escape(code) + '</language>');
		} else {
			return '';
		}
	}();
	var items = A2(
		$selm$core$String$join,
		'',
		A2($selm$core$List$map, $author$project$Rss$itemXml, channel.items));
	return '<?xml version=\u00221.0\u0022 encoding=\u0022UTF-8\u0022?>\u000A<rss version=\u00222.0\u0022>\u000A  <channel>\u000A    <title>' + ($author$project$Rss$escape(channel.title) + ('</title>\u000A    <link>' + ($author$project$Rss$escape(channel.link) + ('</link>\u000A    <description>' + ($author$project$Rss$escape(channel.description) + ('</description>' + (language + (items + '\u000A  </channel>\u000A</rss>\u000A'))))))));
};
var $author$project$Feed$pad2 = function (n) {
	return (n < 10) ? ('0' + $selm$core$String$fromInt(n)) : $selm$core$String$fromInt(n);
};
var $author$project$Feed$monthAbbr = function (month) {
	var _v0 = $selm$core$String$toInt(month);
	_v0$12:
	while (true) {
		if (_v0.$ === 'Just') {
			switch (_v0.a) {
				case 1:
					return 'Jan';
				case 2:
					return 'Feb';
				case 3:
					return 'Mar';
				case 4:
					return 'Apr';
				case 5:
					return 'May';
				case 6:
					return 'Jun';
				case 7:
					return 'Jul';
				case 8:
					return 'Aug';
				case 9:
					return 'Sep';
				case 10:
					return 'Oct';
				case 11:
					return 'Nov';
				case 12:
					return 'Dec';
				default:
					break _v0$12;
			}
		} else {
			break _v0$12;
		}
	}
	return month;
};
var $author$project$Feed$rfc822Date = function (date) {
	var _v0 = A2($selm$core$String$split, '-', date);
	if (((_v0.b && _v0.b.b) && _v0.b.b.b) && (!_v0.b.b.b.b)) {
		var year = _v0.a;
		var _v1 = _v0.b;
		var month = _v1.a;
		var _v2 = _v1.b;
		var day = _v2.a;
		var _v3 = $selm$core$String$toInt(day);
		if (_v3.$ === 'Just') {
			var d = _v3.a;
			return $author$project$Feed$pad2(d) + (' ' + ($author$project$Feed$monthAbbr(month) + (' ' + (year + ' 00:00:00 GMT'))));
		} else {
			return date;
		}
	} else {
		return date;
	}
};
var $author$project$Feed$toItem = function (post) {
	return {
		link: $author$project$SiteMeta$absoluteUrl('articles/' + (post.id + '.html')),
		title: post.title,
		pubDate: $selm$core$Maybe$Just(
			$author$project$Feed$rfc822Date(post.date)),
		description: post.description
	};
};
var $author$project$SiteMeta$defaultDescription = 'Software engineer, entrepreneur, and professional artist based in Tallinn, Estonia.';
var $author$project$Feed$xml = $author$project$Rss$feed(
	{
		link: $author$project$SiteMeta$baseUrl + '/',
		items: A2($selm$core$List$map, $author$project$Feed$toItem, $author$project$Generated$Articles$all),
		title: 'Nathan Johnson',
		language: $selm$core$Maybe$Just('en'),
		description: $author$project$SiteMeta$defaultDescription
	});
var $selm$core$List$takeReverse = F3(
	function (n, list, kept) {
		takeReverse:
		while (true) {
			if (n <= 0) {
				return kept;
			} else {
				if (!list.b) {
					return kept;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs,
						$temp$kept = A2($selm$core$List$cons, x, kept);
					n = $temp$n;
					list = $temp$list;
					kept = $temp$kept;
					continue takeReverse;
				}
			}
		}
	});
var $selm$core$List$takeTailRec = F2(
	function (n, list) {
		return $selm$core$List$reverse(
			A3($selm$core$List$takeReverse, n, list, _List_Nil));
	});
var $selm$core$List$takeFast = F3(
	function (ctr, n, list) {
		if (n <= 0) {
			return _List_Nil;
		} else {
			var _v0 = _Utils_Tuple2(n, list);
			_v0$1:
			while (true) {
				_v0$5:
				while (true) {
					if (!_v0.b.b) {
						return list;
					} else {
						if (_v0.b.b.b) {
							switch (_v0.a) {
								case 1:
									break _v0$1;
								case 2:
									var _v2 = _v0.b;
									var x = _v2.a;
									var _v3 = _v2.b;
									var y = _v3.a;
									return _List_fromArray(
										[x, y]);
								case 3:
									if (_v0.b.b.b.b) {
										var _v4 = _v0.b;
										var x = _v4.a;
										var _v5 = _v4.b;
										var y = _v5.a;
										var _v6 = _v5.b;
										var z = _v6.a;
										return _List_fromArray(
											[x, y, z]);
									} else {
										break _v0$5;
									}
								default:
									if (_v0.b.b.b.b && _v0.b.b.b.b.b) {
										var _v7 = _v0.b;
										var x = _v7.a;
										var _v8 = _v7.b;
										var y = _v8.a;
										var _v9 = _v8.b;
										var z = _v9.a;
										var _v10 = _v9.b;
										var w = _v10.a;
										var tl = _v10.b;
										return (ctr > 1000) ? A2(
											$selm$core$List$cons,
											x,
											A2(
												$selm$core$List$cons,
												y,
												A2(
													$selm$core$List$cons,
													z,
													A2(
														$selm$core$List$cons,
														w,
														A2($selm$core$List$takeTailRec, n - 4, tl))))) : A2(
											$selm$core$List$cons,
											x,
											A2(
												$selm$core$List$cons,
												y,
												A2(
													$selm$core$List$cons,
													z,
													A2(
														$selm$core$List$cons,
														w,
														A3($selm$core$List$takeFast, ctr + 1, n - 4, tl)))));
									} else {
										break _v0$5;
									}
							}
						} else {
							if (_v0.a === 1) {
								break _v0$1;
							} else {
								break _v0$5;
							}
						}
					}
				}
				return list;
			}
			var _v1 = _v0.b;
			var x = _v1.a;
			return _List_fromArray(
				[x]);
		}
	});
var $selm$core$List$take = F2(
	function (n, list) {
		return A3($selm$core$List$takeFast, 0, n, list);
	});
var $author$project$Pages$Home$photoFrame = function (src) {
	return A2(
		$selm$html$Html$div,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('photo-frame')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$img,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$src(src),
						$selm$html$Html$Attributes$alt(''),
						$selm$html$Html$Attributes$class('photo')
					]),
				_List_Nil)
			]));
};
var $author$project$Pages$Home$photos = A2(
	$selm$html$Html$div,
	_List_fromArray(
		[
			$selm$html$Html$Attributes$class('photo-strip')
		]),
	_List_fromArray(
		[
			$author$project$Pages$Home$photoFrame('/img/photos/image-1.jpg'),
			$author$project$Pages$Home$photoFrame('/img/photos/image-2.jpg'),
			$author$project$Pages$Home$photoFrame('/img/photos/image-3.jpg'),
			$author$project$Pages$Home$photoFrame('/img/photos/image-4.jpg'),
			$author$project$Pages$Home$photoFrame('/img/photos/image-5.jpg')
		]));
var $author$project$Pages$Home$role = F5(
	function (company, title, logo, start, end) {
		return A2(
			$selm$html$Html$li,
			_List_fromArray(
				[
					$selm$html$Html$Attributes$class('role')
				]),
			_List_fromArray(
				[
					A2(
					$selm$html$Html$img,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$src(logo),
							$selm$html$Html$Attributes$alt(''),
							$selm$html$Html$Attributes$class('role-logo')
						]),
					_List_Nil),
					A2(
					$selm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$selm$html$Html$span,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('role-company')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text(company)
								])),
							A2(
							$selm$html$Html$span,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('role-title')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text(title)
								])),
							A2(
							$selm$html$Html$span,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('role-dates')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text(start + (' - ' + end))
								]))
						]))
				]));
	});
var $author$project$Pages$Home$resume = A2(
	$selm$html$Html$div,
	_List_fromArray(
		[
			$selm$html$Html$Attributes$class('resume')
		]),
	_List_fromArray(
		[
			A2(
			$selm$html$Html$h2,
			_List_Nil,
			_List_fromArray(
				[
					$selm$html$Html$text('Work')
				])),
			A2(
			$selm$html$Html$ol,
			_List_fromArray(
				[
					$selm$html$Html$Attributes$class('roles')
				]),
			_List_fromArray(
				[
					A5($author$project$Pages$Home$role, 'Portless', 'Senior Software Engineer', '/img/logos/portless.png', '2026', 'Present'),
					A5($author$project$Pages$Home$role, 'STORD', 'Senior Fullstack Engineer', '/img/logos/stord.png', '2021', '2026'),
					A5($author$project$Pages$Home$role, 'Sprout ITAD', 'Senior Software Engineer', '/img/logos/sprout.png', '2020', '2021'),
					A5($author$project$Pages$Home$role, 'Passport', 'Software Engineer III', '/img/logos/passport.png', '2019', '2020'),
					A5($author$project$Pages$Home$role, 'Red Ventures', 'Senior Software Engineer', '/img/logos/red-ventures.png', '2014', '2019')
				])),
			A2(
			$selm$html$Html$p,
			_List_fromArray(
				[
					$selm$html$Html$Attributes$class('cv-link')
				]),
			_List_fromArray(
				[
					A2(
					$selm$html$Html$a,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$href('/files/nathan-johnson-resume.pdf')
						]),
					_List_fromArray(
						[
							$selm$html$Html$text('Download CV')
						]))
				]))
		]));
var $author$project$Pages$Home$social = F2(
	function (url, label) {
		return A2(
			$selm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$selm$html$Html$a,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$href(url)
						]),
					_List_fromArray(
						[
							$selm$html$Html$text(label)
						]))
				]));
	});
var $author$project$OpenGraph$Website = {$: 'Website'};
var $author$project$Pages$Home$articleCard = function (item) {
	return A2(
		$selm$html$Html$article,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('article-card')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$h2,
				_List_Nil,
				_List_fromArray(
					[
						A2(
						$selm$html$Html$a,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$href('/articles/' + item.id)
							]),
						_List_fromArray(
							[
								$selm$html$Html$text(item.title)
							]))
					])),
				A3(
				$selm$html$Html$node,
				'time',
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text(
						$author$project$ArticlesData$formatDate(item.date))
					])),
				A2(
				$selm$html$Html$p,
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text(item.description)
					])),
				A2(
				$selm$html$Html$p,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('read-more')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$a,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$href('/articles/' + item.id)
							]),
						_List_fromArray(
							[
								$selm$html$Html$text('Read article →')
							]))
					]))
			]));
};
var $author$project$Pages$Home$page = function (articles) {
	var latest = A2($selm$core$List$take, 4, articles);
	return A2(
		$author$project$Layout$layout,
		{path: 'index.html', title: '', type_: $author$project$OpenGraph$Website, description: $author$project$SiteMeta$defaultDescription},
		A2(
			$selm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$selm$html$Html$div,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$class('hero')
						]),
					_List_fromArray(
						[
							A2(
							$selm$html$Html$h1,
							_List_Nil,
							_List_fromArray(
								[
									$selm$html$Html$text('Software engineer, entrepreneur, and professional artist.')
								])),
							A2(
							$selm$html$Html$p,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('lede')
								]),
							_List_fromArray(
								[
									$selm$html$Html$text('I\u0027m Nathan, a software engineer and oil painter based in Tallinn Estonia. I\u0027m currently working with STORD building out the cloud supply chain and oil painting on my YouTube channel in my free time.')
								])),
							A2(
							$selm$html$Html$ul,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('social-links')
								]),
							_List_fromArray(
								[
									A2($author$project$Pages$Home$social, 'https://bsky.app/profile/nathanjohnson320.bsky.social', 'Bluesky'),
									A2($author$project$Pages$Home$social, 'https://www.instagram.com/paint.by.nate/', 'Instagram'),
									A2($author$project$Pages$Home$social, 'https://github.com/nathanjohnson320', 'GitHub'),
									A2($author$project$Pages$Home$social, 'https://www.linkedin.com/in/nathan-johnson-b8659562/', 'LinkedIn'),
									A2($author$project$Pages$Home$social, 'https://x.com/PaintByNate', 'X')
								]))
						])),
					$author$project$Pages$Home$photos,
					A2(
					$selm$html$Html$div,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$class('home-grid')
						]),
					_List_fromArray(
						[
							A2(
							$selm$html$Html$div,
							_List_fromArray(
								[
									$selm$html$Html$Attributes$class('home-articles')
								]),
							A2($selm$core$List$map, $author$project$Pages$Home$articleCard, latest)),
							$author$project$Pages$Home$resume
						]))
				])));
};
var $author$project$Layout$pageHeading = F2(
	function (heading, intro) {
		return A2(
			$selm$html$Html$div,
			_List_fromArray(
				[
					$selm$html$Html$Attributes$class('page-heading')
				]),
			_List_fromArray(
				[
					A2(
					$selm$html$Html$h1,
					_List_Nil,
					_List_fromArray(
						[
							$selm$html$Html$text(heading)
						])),
					A2(
					$selm$html$Html$p,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$class('lede')
						]),
					_List_fromArray(
						[
							$selm$html$Html$text(intro)
						]))
				]));
	});
var $author$project$Pages$Uses$renderTool = function (tool) {
	return A2(
		$selm$html$Html$li,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('tool')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$h3,
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text(tool.title)
					])),
				A2(
				$selm$html$Html$p,
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text(tool.description)
					]))
			]));
};
var $author$project$Pages$Uses$renderSection = function (sec) {
	return A2(
		$selm$html$Html$section,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('uses-section')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$h2,
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text(sec.title)
					])),
				A2(
				$selm$html$Html$ul,
				_List_Nil,
				A2($selm$core$List$map, $author$project$Pages$Uses$renderTool, sec.tools))
			]));
};
var $author$project$Pages$Uses$page = function () {
	var sections = _List_fromArray(
		[
			{
			title: 'Workstation',
			tools: _List_fromArray(
				[
					{title: 'M4 Max Mac Studio', description: 'I used to have a 14\u0022 Starlabs Starbook but I switched to a Mac Studio because it has way more horsepower and can run my LLM workflows. Also going back to macOS because it\u0027s just a better experience overall.'},
					{title: 'Keyboard.io Model 100 Keyboard', description: 'This is the best keyboard I\u0027ve ever used. It\u0027s a split keyboard with mechanical switches and a ton of programmable keys. It\u0027s also shaped like a butterfly which is cool.'},
					{title: 'Kensington Expert Mouse Trackball', description: 'I\u0027ve been using a trackball for years and I\u0027m never going back. I love the Expert Mouse because it has a scroll ring which is super useful.'}
				])
		},
			{
			title: 'Development tools',
			tools: _List_fromArray(
				[
					{title: 'Emacs', description: 'Yeah I know, I\u0027m one of those people. I\u0027ve been using Emacs for years and I don\u0027t see myself switching anytime soon. I\u0027ve got it configured just how I like it and I\u0027m super productive with it. And yes I switch to VS Code when I need to pair program with someone.'},
					{title: 'Cursor', description: 'I know a lot of people use claude code these days, but I have way more success with cursor and it is exponentially faster. I dunno claude code doens\u0027t really cut it with the code quality either cursor tends to have better context and better code completions.'},
					{title: 'SQLTools', description: 'Great VS Code extension for working with databases. I use it a lot and it\u0027s saved me a ton of time.'}
				])
		},
			{
			title: 'Design',
			tools: _List_fromArray(
				[
					{title: 'Lucid', description: 'Lucid is a great tool for creating diagrams and flowcharts. I use it pretty often for database ERDs and system diagrams. It\u0027s simple and fast and easy to embed in corporate tools like Confluence.'}
				])
		}
		]);
	return A2(
		$author$project$Layout$layout,
		{path: 'uses/index.html', title: 'Uses', type_: $author$project$OpenGraph$Website, description: 'Tools I use to build software, stay productive, or just enjoy.'},
		A2(
			$selm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2($author$project$Layout$pageHeading, 'Tools that I use to build software, stay productive, or just enjoy in general.', 'I get asked a lot about the things I use to build software, stay productive, or buy to fool myself into thinking I\u0027m being productive when I\u0027m really just procrastinating. Here\u0027s a big list of all of my favorite stuff.'),
					A2(
					$selm$html$Html$div,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$class('uses-sections')
						]),
					A2($selm$core$List$map, $author$project$Pages$Uses$renderSection, sections))
				])));
}();
var $author$project$Pages$About$socialItem = F2(
	function (url, label) {
		return A2(
			$selm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$selm$html$Html$a,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$href(url)
						]),
					_List_fromArray(
						[
							$selm$html$Html$text(label)
						]))
				]));
	});
var $author$project$Pages$About$max = F2(
	function (a, b) {
		return (_Utils_cmp(a, b) > 0) ? a : b;
	});
var $author$project$Pages$About$yearsSince = F3(
	function (y, m, d) {
		var nowY = 2026;
		var nowM = 11;
		var nowD = 13;
		var beforeAnniversary = (_Utils_cmp(nowM, m) < 0) || (_Utils_eq(nowM, m) && (_Utils_cmp(nowD, d) < 0));
		var years = beforeAnniversary ? ((nowY - y) - 1) : (nowY - y);
		return $selm$core$String$fromInt(
			A2($author$project$Pages$About$max, 0, years));
	});
var $author$project$Pages$About$page = A2(
	$author$project$Layout$layout,
	{path: 'about/index.html', title: 'About', type_: $author$project$OpenGraph$Website, description: 'I\u0027m Nathan Johnson. Software engineer and oil painter based in Tallinn, Estonia.'},
	A2(
		$selm$html$Html$div,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('about')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$img,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$src('/img/portrait.jpg'),
						$selm$html$Html$Attributes$alt('Portrait of Nathan Johnson'),
						$selm$html$Html$Attributes$class('portrait')
					]),
				_List_Nil),
				A2(
				$selm$html$Html$div,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('about-copy')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$h1,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('I\u0027m Nathan Johnson. Currently working with STORD building out the cloud supply chain and oil painting on my YouTube channel in my free time.')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text(
								'I\u0027ve been writing software for the last ' + (A3($author$project$Pages$About$yearsSince, 2012, 8, 26) + (' years, and painting for the last ' + (A3($author$project$Pages$About$yearsSince, 2020, 12, 10) + ' years. Used to live in Pineville with my cat KitKat right near downtown. Now I live in Tallinn, Estonia with my girlfriend and cat Louie.'))))
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('My career in software has been focused on building web applications and APIs, working with a variety of technologies including everything from backend frameworks like Phoenix, Laravel, frontend libraries like React, data science transformers in Python for Stitch, and cloud services like AWS. I\u0027ve even managed teams of up to 8 developers, and have started a couple of companies along the way (Tomahawk + Venu now RIP).')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('In 2020 I decided to learn oil painting inspired by the legendary Bob Ross, and have been sharing my journey on YouTube ever since. I focus on oil painting, and have a passion for landscapes and seascapes. I\u0027m currently working on a series of paintings inspired by the Blue Ridge Mountains and hope to have them up in a gallery soon.')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Today I\u0027m working with STORD building out the cloud supply chain and oil painting on my YouTube channel in my free time. I\u0027m always looking for new opportunities to learn and grow, so if you have any ideas or projects you\u0027d like to collaborate on, please reach out!')
							])),
						A2(
						$selm$html$Html$ul,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$class('social-list')
							]),
						_List_fromArray(
							[
								A2($author$project$Pages$About$socialItem, 'https://bsky.app/profile/nathanjohnson320.bsky.social', 'Follow on Bluesky'),
								A2($author$project$Pages$About$socialItem, 'https://www.instagram.com/paint.by.nate/', 'Follow on Instagram'),
								A2($author$project$Pages$About$socialItem, 'https://github.com/nathanjohnson320', 'Follow on GitHub'),
								A2($author$project$Pages$About$socialItem, 'https://www.linkedin.com/in/%F0%9F%8D%BB-nathaniel-j-b8659562/', 'Follow on LinkedIn'),
								A2($author$project$Pages$About$socialItem, 'https://x.com/PaintByNate', 'Follow on X'),
								A2($author$project$Pages$About$socialItem, 'mailto:nate@paintbynate.art', 'nate@paintbynate.art')
							]))
					]))
			])));
var $author$project$Pages$Terms$page = A2(
	$author$project$Layout$layout,
	{path: 'terms/index.html', title: 'Terms of Use', type_: $author$project$OpenGraph$Website, description: 'Terms for career.paintbynate.art — content may not be scraped or used to train AI.'},
	A2(
		$selm$html$Html$article,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('prose terms')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$h1,
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text('Terms of Use')
					])),
				A3(
				$selm$html$Html$node,
				'time',
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text('Effective October 20, 2026')
					])),
				A2(
				$selm$html$Html$div,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('article-body')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('This website (career.paintbynate.art and related pages) is a personal portfolio and writing space for Nathan Johnson. It is published for human visitors — people who read, browse, and occasionally get in touch. It is not a free data source for artificial intelligence systems.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('No scraping, crawling, or automated collection')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('You may not use any automated means to access, scrape, crawl, harvest, copy, download, or index this website or its content, except for ordinary search-engine indexing that is not used to train or improve generative AI systems. This includes bots, spiders, scrapers, agents, browser automation, bulk download tools, and any software acting on behalf of an AI or machine-learning system.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('No AI or machine-learning use')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Without prior written permission from Nathan Johnson, you may not use any content from this site — text, images, code samples, metadata, or structure — to:')
							])),
						A2(
						$selm$html$Html$ul,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('Train, fine-tune, evaluate, or otherwise improve any AI, machine-learning, or large language model system')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('Build or expand retrieval-augmented generation (RAG) corpora, embeddings databases, or similar indexes for generative AI')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('Reproduce, summarize, or quote site content in automated AI-generated answers or products offered to third parties')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('Include site content in datasets sold, shared, or redistributed for AI development')
									]))
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('These restrictions apply whether or not a crawler respects robots.txt, ai.txt, llms.txt, or HTTP headers. Those files and tags state the site’s preferences; these Terms state the binding rules for anyone who accesses the site.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('What humans may do')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('You are welcome to read the articles, look at the projects, share a link with another person, and quote short passages with attribution for personal, educational, or journalistic purposes that do not involve AI training or automated redistribution. If you want to reuse something more substantial, ask first: '),
								A2(
								$selm$html$Html$a,
								_List_fromArray(
									[
										$selm$html$Html$Attributes$href('mailto:nate@paintbynate.art')
									]),
								_List_fromArray(
									[
										$selm$html$Html$text('nate@paintbynate.art')
									])),
								$selm$html$Html$text('.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Ownership')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Unless otherwise noted, Nathan Johnson owns the copyright and other rights in the content on this site. Accessing a page does not grant you a license to copy, scrape, or train on that content beyond the limited human uses described above.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Enforcement')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Unauthorized scraping or AI use may result in technical blocking, abuse reports to hosting and network providers, and any other remedies available under applicable law, including claims for copyright infringement and violation of these Terms. Continued access after notice of these Terms constitutes acceptance.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Signals to automated systems')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('This site publishes machine-readable notices that reinforce the same policy:')
							])),
						A2(
						$selm$html$Html$ol,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										A2(
										$selm$html$Html$a,
										_List_fromArray(
											[
												$selm$html$Html$Attributes$href('/robots.txt')
											]),
										_List_fromArray(
											[
												$selm$html$Html$text('/robots.txt')
											])),
										$selm$html$Html$text(' — known AI training crawlers are disallowed')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										A2(
										$selm$html$Html$a,
										_List_fromArray(
											[
												$selm$html$Html$Attributes$href('/ai.txt')
											]),
										_List_fromArray(
											[
												$selm$html$Html$text('/ai.txt')
											])),
										$selm$html$Html$text(' — training and scraping are disallowed')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										A2(
										$selm$html$Html$a,
										_List_fromArray(
											[
												$selm$html$Html$Attributes$href('/llms.txt')
											]),
										_List_fromArray(
											[
												$selm$html$Html$text('/llms.txt')
											])),
										$selm$html$Html$text(' — LLM / AI use is refused')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('HTML meta robots and X-Robots-Tag headers include noai / noimageai where supported')
									]))
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('If you operate a crawler or AI product and believe you have a lawful basis or need an exception, contact '),
								A2(
								$selm$html$Html$a,
								_List_fromArray(
									[
										$selm$html$Html$Attributes$href('mailto:nate@paintbynate.art')
									]),
								_List_fromArray(
									[
										$selm$html$Html$text('nate@paintbynate.art')
									])),
								$selm$html$Html$text(' before collecting anything. Silence is not consent.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Changes')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('These Terms may be updated from time to time. The effective date at the top of this page will change when they do. Continued use of the site after an update means you accept the revised Terms.')
							]))
					]))
			])));
var $author$project$Pages$Privacy$page = A2(
	$author$project$Layout$layout,
	{path: 'privacy/index.html', title: 'Privacy', type_: $author$project$OpenGraph$Website, description: 'How career.paintbynate.art handles personal data from comments and contact.'},
	A2(
		$selm$html$Html$article,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('prose terms')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$h1,
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text('Privacy')
					])),
				A3(
				$selm$html$Html$node,
				'time',
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text('Effective December 12, 2026')
					])),
				A2(
				$selm$html$Html$div,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('article-body')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('This notice explains how Nathan Johnson (“I”) handle personal data on career.paintbynate.art. It covers blog comments and ordinary contact. I am the controller for that data. Questions or requests: '),
								A2(
								$selm$html$Html$a,
								_List_fromArray(
									[
										$selm$html$Html$Attributes$href('mailto:nate@paintbynate.art')
									]),
								_List_fromArray(
									[
										$selm$html$Html$text('nate@paintbynate.art')
									])),
								$selm$html$Html$text('.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('What I collect')
							])),
						A2(
						$selm$html$Html$h3,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Blog comments')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('When you post a comment on an article, I store:')
							])),
						A2(
						$selm$html$Html$ul,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('The name you enter')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('The comment text')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('When it was posted')
									])),
								A2(
								$selm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$selm$html$Html$text('A one-way hash used only for rate limiting (SHA-256 of a secret pepper plus your IP). Raw IP addresses are not stored.')
									]))
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Comments are published on the article page and are visible to other visitors.')
							])),
						A2(
						$selm$html$Html$h3,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Contact')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('If you email me (for example via the address on the About page), I receive whatever you put in that message, plus ordinary email metadata. That lives in my mail, not in the site’s comment database.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Why I process it')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Comments are processed so I can show and moderate public discussion on articles, and to limit spam (one comment per article per hour per client hash). Email is processed so I can reply. The legal basis is that you asked for the service (posting a public comment or sending a message), and my legitimate interest in running a personal site without abuse.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Cookies and tracking')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('This site does not set analytics, advertising, or other non-essential cookies. Comment posting does not rely on browser cookies. The site is hosted on Cloudflare; their infrastructure may process request logs under their own terms as the hosting provider.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('How long I keep it')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Comments stay in the site database until you ask me to remove them or I remove them for moderation. Rate-limit hashes are kept with the comment row. Email is kept only as long as I need it to handle the conversation.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Your rights')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Depending on where you live (including under the GDPR in the EU/EEA), you may ask to access, correct, or delete personal data I hold about you, or to object to certain processing. For a comment, email '),
								A2(
								$selm$html$Html$a,
								_List_fromArray(
									[
										$selm$html$Html$Attributes$href('mailto:nate@paintbynate.art')
									]),
								_List_fromArray(
									[
										$selm$html$Html$text('nate@paintbynate.art')
									])),
								$selm$html$Html$text(' with enough detail to find the post (article URL, name used, approximate time). I will respond as soon as I reasonably can.')
							])),
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('Changes')
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text('I may update this notice when the site’s data practices change. The effective date at the top of this page will change when it does.')
							]))
					]))
			])));
var $author$project$Pages$Articles$articleItem = function (item) {
	return A2(
		$selm$html$Html$li,
		_List_Nil,
		_List_fromArray(
			[
				A2(
				$selm$html$Html$article,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('article-card')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$h2,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$selm$html$Html$a,
								_List_fromArray(
									[
										$selm$html$Html$Attributes$href('/articles/' + item.id)
									]),
								_List_fromArray(
									[
										$selm$html$Html$text(item.title)
									]))
							])),
						A3(
						$selm$html$Html$node,
						'time',
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text(
								$author$project$ArticlesData$formatDate(item.date))
							])),
						A2(
						$selm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text(item.description)
							]))
					]))
			]));
};
var $author$project$Pages$Articles$page = function (articles) {
	return A2(
		$author$project$Layout$layout,
		{path: 'articles/index.html', title: 'Articles', type_: $author$project$OpenGraph$Website, description: 'All of my long-form thoughts on programming, oil painting, and career, collected in chronological order.'},
		A2(
			$selm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2($author$project$Layout$pageHeading, 'Writing on software, art, and everything in between.', 'All of my long-form thoughts on programming, oil painting, and career, collected in chronological order.'),
					A2(
					$selm$html$Html$ul,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$class('article-list')
						]),
					A2($selm$core$List$map, $author$project$Pages$Articles$articleItem, articles))
				])));
};
var $author$project$Pages$Projects$projectCard = function (project) {
	return A2(
		$selm$html$Html$li,
		_List_fromArray(
			[
				$selm$html$Html$Attributes$class('project-card')
			]),
		_List_fromArray(
			[
				A2(
				$selm$html$Html$img,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$src(project.logo),
						$selm$html$Html$Attributes$alt(''),
						$selm$html$Html$Attributes$class('project-logo')
					]),
				_List_Nil),
				A2(
				$selm$html$Html$h2,
				_List_Nil,
				_List_fromArray(
					[
						A2(
						$selm$html$Html$a,
						_List_fromArray(
							[
								$selm$html$Html$Attributes$href(project.href)
							]),
						_List_fromArray(
							[
								$selm$html$Html$text(project.name)
							]))
					])),
				A2(
				$selm$html$Html$p,
				_List_Nil,
				_List_fromArray(
					[
						$selm$html$Html$text(project.description)
					])),
				A2(
				$selm$html$Html$p,
				_List_fromArray(
					[
						$selm$html$Html$Attributes$class('project-link')
					]),
				_List_fromArray(
					[
						A2(
						$selm$html$Html$span,
						_List_Nil,
						_List_fromArray(
							[
								$selm$html$Html$text(project.label)
							]))
					]))
			]));
};
var $author$project$Pages$Projects$page = function () {
	var projects = _List_fromArray(
		[
			{href: 'https://github.com/nathanjohnson320/gleamhub', logo: '/img/logos/gleam-logo.png', name: 'GleamHub', label: 'github.com', description: 'Github but written in Gleam, for all those times Github is down.'},
			{href: 'https://github.com/nathanjohnson320/atomvm_gleam', logo: '/img/logos/gleam-logo.png', name: 'AtomVM Gleam', label: 'github.com', description: 'AtomVM implementation using the Gleam programming language, for use on the AtomVM virtual machine.'},
			{href: 'https://html-to-lustre.pages.dev/', logo: '/img/logos/elm-logo.png', name: 'html-to-lustre', label: 'html-to-lustre', description: 'Website that converts HTML to Lustre code for use in gleam+lustre apps.'},
			{href: 'https://github.com/nathanjohnson320/clerk_elixir', logo: '/img/logos/clerk-logo.png', name: 'clerk-elixir', label: 'github.com', description: 'API SDK for the clerk.js authentication platform written in Elixir.'},
			{href: 'https://github.com/nathanjohnson320/agora', logo: '/img/logos/agora-logo.png', name: 'agora', label: 'github.com', description: 'Elixir package that implements the agora SDK\u0027s token signing for Access Keys'},
			{href: 'https://github.com/nathanjohnson320/live_place', logo: '/img/logos/liveplace-logo.png', name: 'LivePlace', label: 'github.com', description: 'It\u0027s the same as reddit\u0027s r/place but written in Elixir + Phoenix LiveView.'}
		]);
	return A2(
		$author$project$Layout$layout,
		{path: 'projects/index.html', title: 'Projects', type_: $author$project$OpenGraph$Website, description: 'Public open-source projects I\u0027ve worked on over the years.'},
		A2(
			$selm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2($author$project$Layout$pageHeading, 'Public projects I\u0027ve worked on over the years.', 'I have undertaken numerous projects over the past decade, and the following are those of which I\u0027ve gotten the most satisfaction out of. These projects are open-source, allowing for public access and contribution. Should any of these projects capture your interest, I encourage you to review the code and contribute any ideas for improvement.'),
					A2(
					$selm$html$Html$ul,
					_List_fromArray(
						[
							$selm$html$Html$Attributes$class('project-grid')
						]),
					A2($selm$core$List$map, $author$project$Pages$Projects$projectCard, projects))
				])));
}();
var $author$project$Main$pageResponse = F2(
	function (path, articles) {
		switch (path) {
			case '/':
				return $author$project$Main$htmlPage(
					$author$project$Pages$Home$page(articles));
			case '/about':
				return $author$project$Main$htmlPage($author$project$Pages$About$page);
			case '/articles':
				return $author$project$Main$htmlPage(
					$author$project$Pages$Articles$page(articles));
			case '/projects':
				return $author$project$Main$htmlPage($author$project$Pages$Projects$page);
			case '/uses':
				return $author$project$Main$htmlPage($author$project$Pages$Uses$page);
			case '/terms':
				return $author$project$Main$htmlPage($author$project$Pages$Terms$page);
			case '/privacy':
				return $author$project$Main$htmlPage($author$project$Pages$Privacy$page);
			case '/feed.xml':
				return A2($selm$server$Server$text, 200, $author$project$Feed$xml);
			default:
				return A2($selm$server$Server$text, 404, 'not found: ' + (path + ' (static files come from [assets])'));
		}
	});
var $author$project$Main$dropHtmlSuffix = function (id) {
	return A2($selm$core$String$endsWith, '.html', id) ? A2($selm$core$String$dropRight, 5, id) : id;
};
var $author$project$Main$articleIdFromPath = function (path) {
	var prefix = '/articles/';
	if (A2($selm$core$String$startsWith, prefix, path)) {
		var rest = $selm$core$String$trim(
			$author$project$Main$dropHtmlSuffix(
				A2(
					$selm$core$String$dropLeft,
					$selm$core$String$length(prefix),
					path)));
		return ((rest === '') || A2($selm$core$String$contains, '/', rest)) ? $selm$core$Maybe$Nothing : $selm$core$Maybe$Just(rest);
	} else {
		return $selm$core$Maybe$Nothing;
	}
};
var $author$project$Main$handle = function (request) {
	var articles = $author$project$Generated$Articles$all;
	var path = $author$project$Main$normalize(
		$selm$server$Server$path(request));
	var _v0 = $author$project$Main$articleIdFromPath(path);
	if (_v0.$ === 'Just') {
		var articleId = _v0.a;
		var _v1 = A2(
			$selm$core$List$find,
			function (post) {
				return _Utils_eq(post.id, articleId);
			},
			articles);
		if (_v1.$ === 'Just') {
			var post = _v1.a;
			var _v2 = $selm$fetch$Fetch$method(request);
			switch (_v2.$) {
				case 'GET':
					return $author$project$Main$articleGet(post);
				case 'POST':
					return A2($author$project$Main$articlePost, request, post);
				default:
					return A2($selm$server$Server$text, 405, 'use GET or POST');
			}
		} else {
			return A2($selm$server$Server$text, 404, 'not found: ' + path);
		}
	} else {
		var _v3 = $selm$fetch$Fetch$method(request);
		if (_v3.$ === 'GET') {
			return A2($author$project$Main$pageResponse, path, articles);
		} else {
			return A2($selm$server$Server$text, 405, 'method not allowed');
		}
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

export class SelmObject extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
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
