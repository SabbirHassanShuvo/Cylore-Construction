<?php

namespace App\Http\Controllers\fornt;

use App\Http\Controllers\Controller;
use App\Mail\ContactEmail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    public function index(Request $request)
    {
        // ফর্ম ভ্যালিডেশন
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'email' => 'required|email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $mailData = [
            'name' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
            'subject' => $request->subject,
            'message' => $request->message,
        ];

        $send = Mail::to('admin@exmple.com')->send(new ContactEmail($mailData));

        return response()->json([
            'status' => true,
            'message' => 'Thanks for contacting us, we will get back to you soon!',
        ]);
    }
}
