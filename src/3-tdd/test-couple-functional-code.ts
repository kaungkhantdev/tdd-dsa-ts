function sendSMS(str: string)
{
   // call sms api directly
    // this is can't test, don't know, it's send or unsend
    /**
     * fetch('smsApi', {})
     **/
}

// Solution: using like that, can do mock for send, then can test send or unsend
class SMSSender
{
    send(str: string): void
    {

    }
}

function sendSMS2(message: string, sender:SMSSender)
{

}