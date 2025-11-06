<?php

namespace App\Http\Controllers\fornt;

use App\Http\Controllers\Controller;
use App\Models\Member;
use Illuminate\Http\Request;

class MemberController extends Controller
{
    public function index()
    {
        $testimonial = Member::where('status', 1)->orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $testimonial
        ]);
    }
}
